import { useState } from "react";
import {
  Box,
  Button,
  Flex,
  HStack,
  Text,
  Textarea,
} from "@chakra-ui/react";
import { AddIcon } from "@chakra-ui/icons";

export function NoteComposer({ onAdd }) {
  const [draft, setDraft] = useState("");
  const canSubmit = draft.trim().length > 0;

  const handleSubmit = () => {
    if (onAdd(draft)) {
      setDraft("");
    }
  };

  const handleKeyDown = (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      handleSubmit();
    }
  };

  return (
    <Box
      as="section"
      aria-label="New note"
      bg="surface"
      borderWidth="1px"
      borderColor="borderSubtle"
      borderRadius="2xl"
      boxShadow="sm"
      p={{ base: 4, sm: 5 }}
      transition="box-shadow 0.2s ease, border-color 0.2s ease"
      _focusWithin={{ boxShadow: "md", borderColor: "brand.500" }}
    >
      <Flex justify="space-between" align="center" mb={3}>
        <Text fontWeight="semibold" fontSize="sm" color="textPrimary">
          Quick capture
        </Text>
        <Text fontSize="xs" color="textSecondary">
          Ctrl + Enter to add
        </Text>
      </Flex>

      <Textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Place your thoughts here..."
        minH={{ base: "110px", sm: "130px" }}
        bg="surfaceMuted"
        borderColor="borderSubtle"
        borderWidth="1px"
        textColor="textPrimary"
        color="textPrimary"
        _placeholder={{ color: "textSecondary" }}
        resize="vertical"
        focusBorderColor="brand.500"
      />

      <Flex
        mt={3}
        gap={3}
        wrap="wrap"
        align="center"
        justify="space-between"
      >
        <Text fontSize="xs" color="textSecondary">
          {draft.length > 0
            ? `${draft.trim().length} character${draft.trim().length === 1 ? "" : "s"}`
            : "Ideas are saved locally in your browser."}
        </Text>
        <HStack spacing={3}>
          <Button
            colorScheme="brand"
            onClick={handleSubmit}
            isDisabled={!canSubmit}
            leftIcon={<AddIcon boxSize={3} />}
            px={5}
            boxShadow="sm"
          >
            Add note
          </Button>
        </HStack>
      </Flex>
    </Box>
  );
}
