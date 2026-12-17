import { Box, Flex, useDisclosure } from "@chakra-ui/react";
import { useEffect } from "react";
import { Header } from "./components/Header";
import { NotesContainer } from "./components/NotesContainer";
import { WelcomeModal } from "./components/WelcomeModal";
import { useHotkey } from "./hooks/useHotkey";
import { STORAGE_KEYS } from "./utils/storage";

function App() {
  const { isOpen, onOpen, onClose } = useDisclosure();

  // Show the introduction modal on first visit.
  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEYS.welcomeSeen)) {
      localStorage.setItem(STORAGE_KEYS.welcomeSeen, "true");
      onOpen();
    }
  }, [onOpen]);

  useHotkey({ altKey: true, key: "i" }, onOpen);

  return (
    <Flex direction="column" minH="100vh" bg="appBg">
      <WelcomeModal isOpen={isOpen} onClose={onClose} />
      <Header onOpenInfo={onOpen} />
      <Box
        as="main"
        flex={1}
        px={{ base: 4, sm: 6 }}
        py={{ base: 6, md: 10 }}
      >
        <Box maxW="1180px" mx="auto">
          <NotesContainer />
        </Box>
      </Box>
    </Flex>
  );
}

export default App;
