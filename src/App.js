import React, { useRef, useState, useEffect } from "react";
import {
  ChakraProvider,
  Box,
  Heading,
  Text,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  HStack,
  Icon,
  useColorModeValue,
  Flex,
  Grid,
  Input,
  InputGroup,
  InputRightElement,
  Button,
  Stack,
  Badge,
} from "@chakra-ui/react";
import { FaUser, FaCogs, FaChartLine, FaInfoCircle } from "react-icons/fa";
// Remove unused imports

// Product functionalities and sections
const productData = [
  {
    key: "feature1",
    title: "Conversation.AI",
    icon: FaUser,
    description:
      "Onboarding tools to ensure a smooth product set-up experience.",
    sections: [
      {
        key: "guides",
        title: "Guides & Help",
        details:
          "Explore detailed product guides and FAQs to quickly resolve your queries.",
      },
      {
        key: "support",
        title: "Support Channels",
        details:
          "Connect with our support team via chat, email, or phone for instant solutions.",
      },
    ],
  },
  {
    key: "feature2",
    title: "AMS.AI",
    icon: FaCogs,
    description:
      "Automate repetitive tasks and workflows for enhanced efficiency.",
    sections: [
      {
        key: "workflow",
        title: "Workflow Automation",
        details:
          "Create custom automation workflows and trigger actions based on product events.",
      },
      {
        key: "integrations",
        title: "Integrations",
        details:
          "Connect to major platforms with ready-to-use integrations, reducing manual effort.",
      },
    ],
  },
  {
    key: "feature3",
    title: "Insights.AI",
    icon: FaChartLine,
    description:
      "Analyze product metrics in real-time and make data-driven decisions.",
    sections: [
      {
        key: "realtime",
        title: "Realtime Insights",
        details:
          "Get up-to-date performance data with live dashboard updates. Easily monitor KPIs across teams.",
      },
      {
        key: "trend",
        title: "Trend Analysis",
        details:
          "Visualize historical data trends with intuitive charts and graphs for deeper product understanding.",
      },
    ],
  },
];

// Card component to display each main functionality
function FeatureCard({ title, description, icon, sections, expandedSections, onSectionToggle }) {
  const cardBg = useColorModeValue("white", "gray.800");
  const textColor = useColorModeValue("gray.600", "white");
  return (
    <Box
      bg={cardBg}
      borderRadius="xl"
      boxShadow="md"
      p={6}
      mb={6}
      maxW="xl"
      w="100%"
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      transition="box-shadow 0.2s"
      _hover={{ boxShadow: "lg" }}
    >
      <HStack spacing={4} mb={2}>
        <Icon as={icon} boxSize={8} color="blue.500" />
        <Heading size="md" color={textColor}>{title}</Heading>
      </HStack>
      <Text mb={4} color={textColor}>
        {description}
      </Text>
      <Accordion allowMultiple>
        {sections.map((section) => (
          <AccordionItem key={section.key} isExpanded={expandedSections && expandedSections.includes(section.key)}>
            {() => (
              <>
                <AccordionButton onClick={() => onSectionToggle(section.key)}>
                  <Box as="span" flex="1" textAlign="left" color={textColor}>
                    {section.title}
                  </Box>
                  <AccordionIcon />
                  {expandedSections && expandedSections.includes(section.key) && (
                    <Icon
                      as={FaInfoCircle}
                      color="blue.400"
                      boxSize={5}
                      ml={2}
                    />
                  )}
                </AccordionButton>
                {expandedSections && expandedSections.includes(section.key) && (
                  <AccordionPanel pb={4} color={textColor}>{section.details}</AccordionPanel>
                )}
              </>
            )}
          </AccordionItem>
        ))}
      </Accordion>
    </Box>
  );
}

// Main App component
function App() {
  const cardRefs = useRef({});
  const [focusedKey, setFocusedKey] = useState(null);
  const [matchedKeys, setMatchedKeys] = useState([]);
  const [matchIndex, setMatchIndex] = useState(0);
  const [query, setQuery] = useState("");
  const [searchMessage, setSearchMessage] = useState("");
  const [showSearchMessage, setShowSearchMessage] = useState(false);
  const [expandedSections, setExpandedSections] = useState({});
  // Removed colorMode and toggleColorMode for dark mode functionality

  // ensure refs exist for each card
  useEffect(() => {
    productData.forEach((p) => {
      if (!cardRefs.current[p.key]) cardRefs.current[p.key] = React.createRef();
    });
  }, []);

  const focusCard = (key) => {
    const ref = cardRefs.current[key];
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "center" });
      setFocusedKey(key);
      // clear search message
      setSearchMessage("");
    }
  };

  const handleSearch = () => {
    const q = query.trim().toLowerCase();
    if (!q) {
      setSearchMessage("Please enter text to search");
      setShowSearchMessage(true);
      setTimeout(() => setShowSearchMessage(false), 1800);
      return;
    }
    let cardsToSearch = productData;
    if (focusedKey) {
      cardsToSearch = productData.filter((p) => p.key === focusedKey);
    }
    // Only search sections, unwrap matching sections
    const newExpandedSections = {};
    const matches = cardsToSearch.filter((p) => {
      const matchedSections = p.sections.filter((s) =>
        (s.title + " " + s.details).toLowerCase().includes(q)
      );
      if (matchedSections.length > 0) {
        newExpandedSections[p.key] = matchedSections.map((s) => s.key);
        return true;
      }
      return false;
    });
    setExpandedSections(newExpandedSections);
    if (matches.length > 0) {
      const keys = matches.map((m) => m.key);
      setMatchedKeys(keys);
      setMatchIndex(0);
      focusCard(keys[0]);
      setSearchMessage("");
    } else {
      setMatchedKeys([]);
      setMatchIndex(0);
      setSearchMessage("No search result found");
      setShowSearchMessage(true);
      setTimeout(() => setShowSearchMessage(false), 1800);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const bg = useColorModeValue("gray.50", "gray.900");

  const clearSearch = () => {
    setMatchedKeys([]);
    setMatchIndex(0);
    setSearchMessage("");
    setExpandedSections({});
    setQuery("");
    setShowSearchMessage(false);
  };

  // Reserve space for search message to prevent layout shift
  const searchMessageHeight = 28; // px

  return (
    <ChakraProvider>
      <Box minH="100vh" bg={bg} py={6} px={4}>
            {/* Page heading */}
            <Box mb={4} pl={2}>
              <Box borderLeftWidth="6px" borderLeftColor="blue.500" pl={4} py={2} borderRadius="md">
                <Heading as="h1" size="xl" fontWeight="700" color="blue.700">
                  Converse Platform Overview
                </Heading>
              </Box>
            </Box>

            {/* Navbar */}
            <Box mb={6}>
              <Flex
                align="center"
                justify="space-between"
                wrap="wrap"
                gap={4}
                mb={2}
              >
                <Stack direction={["column", "row"]} spacing={3} wrap="wrap">
                  {productData.map((p) => (
                    <Button
                      key={p.key}
                      size="sm"
                      variant={p.key === focusedKey ? "solid" : "ghost"}
                      onClick={() => {
                        // toggle focus on click
                        if (focusedKey === p.key) {
                          setFocusedKey(null);
                        } else {
                          focusCard(p.key);
                        }
                        // clicking a title clears previous search matches
                        setMatchedKeys([]);
                        setMatchIndex(0);
                        setQuery("");
                        setSearchMessage("");
                      }}
                    >
                      {p.title}
                    </Button>
                  ))}
                </Stack>

                <Flex align="center" gap={3}>
                  {matchedKeys && matchedKeys.length > 1 && (
                    <HStack spacing={2} mr={2}>
                      <Button size="xs" onClick={() => {
                        const prev = (matchIndex - 1 + matchedKeys.length) % matchedKeys.length;
                        setMatchIndex(prev);
                        focusCard(matchedKeys[prev]);
                      }}>{'‹'}</Button>
                      <Badge>{`${matchIndex + 1}/${matchedKeys.length}`}</Badge>
                      <Button size="xs" onClick={() => {
                        const next = (matchIndex + 1) % matchedKeys.length;
                        setMatchIndex(next);
                        focusCard(matchedKeys[next]);
                      }}>{'›'}</Button>
                    </HStack>
                  )}

                  <Box position="relative" w="100%">
                    <InputGroup maxW={["100%","60%","400px"]}>
                      <Input
                        placeholder="Search section.."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={onKeyDown}
                      />
                      <InputRightElement width="8.5rem">
                        <Button h="1.75rem" size="sm" onClick={handleSearch} mr={2}>
                          Search
                        </Button>
                        {query && (
                          <Button h="1.75rem" size="sm" variant="outline" onClick={clearSearch}>
                            Clear
                          </Button>
                        )}
                      </InputRightElement>
                    </InputGroup>
                    <Box minHeight={`${searchMessageHeight}px`} position="relative">
                      {showSearchMessage && searchMessage && (
                        <Text
                          position="absolute"
                          left={0}
                          top={0}
                          w="100%"
                          color="red.400"
                          fontWeight="bold"
                          fontSize="sm"
                          textAlign="left"
                        >
                          {searchMessage}
                        </Text>
                      )}
                    </Box>
                  </Box>

                  {/* Removed dark mode toggle button */}
                </Flex>
              </Flex>

            </Box>

        {/* Cards grid - responsive and equal-height cards */}
        <Grid templateColumns={["repeat(1,1fr)", "repeat(2,1fr)", "repeat(3,1fr)"]} gap={6}>
          {productData.map((feature) => {
            const isMatched = matchedKeys && matchedKeys.includes(feature.key);
            const isFocused = focusedKey === feature.key;
            const boxShadow = isFocused
              ? "0 8px 30px rgba(66,153,225,0.25)"
              : isMatched
              ? "0 6px 20px rgba(234,88,12,0.12)"
              : "md";
            const border = isFocused ? "1px solid" : isMatched ? "1px dashed" : "none";
            const borderColor = isFocused ? "blue.300" : isMatched ? "orange.300" : "transparent";

            return (
              <Box
                key={feature.key}
                ref={cardRefs.current[feature.key]}
                id={feature.key}
                transition="box-shadow 0.2s, transform 0.15s"
                boxShadow={boxShadow}
                transform={isFocused ? "scale(1.01)" : "none"}
                border={border}
                borderColor={borderColor}
                borderRadius="xl"
                p={0}
                alignSelf="start"
              >
                <FeatureCard
                  title={feature.title}
                  description={feature.description}
                  icon={feature.icon}
                  sections={feature.sections}
                  expandedSections={expandedSections[feature.key]}
                  onSectionToggle={(sectionKey) => {
                    setExpandedSections(prev => {
                      const current = prev[feature.key] || [];
                      const isOpen = current.includes(sectionKey);
                      return {
                        ...prev,
                        [feature.key]: isOpen
                          ? current.filter(k => k !== sectionKey)
                          : [...current, sectionKey],
                      };
                    });
                  }}
                />
              </Box>
            );
          })}
        </Grid>
      </Box>
    </ChakraProvider>
  );
}

export default App;


