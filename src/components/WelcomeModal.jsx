import {
  Box,
  Button,
  HStack,
  List,
  ListIcon,
  ListItem,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Stack,
  Text,
} from "@chakra-ui/react";
import {
  CheckCircleIcon,
  EditIcon,
  LockIcon,
  SearchIcon,
} from "@chakra-ui/icons";

const highlights = [
  {
    icon: EditIcon,
    title: "Jot it down",
    description: "Capture a thought and hit Ctrl + Enter. No forms, no friction.",
  },
  {
    icon: CheckCircleIcon,
    title: "Edit anytime",
    description: "Click any note to edit inline. Every keystroke is saved automatically.",
  },
  {
    icon: SearchIcon,
    title: "Find it fast",
    description: "Search and sort your notes instantly. Press / to jump to search.",
  },
  {
    icon: LockIcon,
    title: "Local & private",
    description: "Your notes never leave your browser. Everything stays in local storage.",
  },
];

export function WelcomeModal({ isOpen, onClose }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" isCentered>
      <ModalOverlay backdropFilter="blur(4px)" bg="blackAlpha.600" />
      <ModalContent borderRadius="2xl" bg="surface" overflow="hidden">
        <Box
          bgGradient="linear(to-r, brand.500, brand.700)"
          color="white"
          px={6}
          pt={7}
          pb={6}
        >
          <ModalCloseButton top={3} right={3} />
          <Text fontSize="sm" fontWeight="semibold" opacity={0.85} letterSpacing="wide">
            WELCOME
          </Text>
          <ModalHeader px={0} pt={1} pb={1} fontSize="2xl">
            QuickWrite
          </ModalHeader>
          <Text fontSize="sm" opacity={0.92}>
            Your one-stop place for spontaneous ideas.
          </Text>
        </Box>

        <ModalBody px={6} py={6}>
          <Stack spacing={4}>
            <Text fontSize="sm" color="textSecondary" lineHeight="1.6">
              QuickWrite is built for ideas that arrive without warning. Write a
              note, add it, and get back to your day — all ideas matter, even the
              brief ones.
            </Text>
            <List spacing={3}>
              {highlights.map(({ icon, title, description }) => (
                <ListItem key={title} display="flex" alignItems="flex-start">
                  <ListIcon
                    as={icon}
                    color="accent"
                    boxSize={5}
                    mt={0.5}
                    mr={3}
                    flexShrink={0}
                  />
                  <Box>
                    <Text fontWeight="semibold" fontSize="sm">
                      {title}
                    </Text>
                    <Text fontSize="sm" color="textSecondary">
                      {description}
                    </Text>
                  </Box>
                </ListItem>
              ))}
            </List>
          </Stack>
        </ModalBody>

        <ModalFooter px={6} pb={6} pt={0}>
          <HStack w="100%" justify="flex-end">
            <Button
              colorScheme="brand"
              onClick={onClose}
              px={6}
              boxShadow="sm"
            >
              Start writing
            </Button>
          </HStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
