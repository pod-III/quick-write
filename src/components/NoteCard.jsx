import {
  Card,
  CardBody,
  Editable,
  EditablePreview,
  EditableTextarea,
  Flex,
  HStack,
  IconButton,
  Text,
  Tooltip,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
import { CopyIcon, DeleteIcon, TimeIcon } from "@chakra-ui/icons";
import { formatFullDate, formatRelativeTime } from "../utils/format";

export default function NoteCard({ note, onSave, onChange, onDelete }) {
  const toast = useToast();
  const deleteHoverBg = useColorModeValue("red.50", "rgba(254, 178, 178, 0.12)");
  const timestamp = note.updatedAt ?? note.createdAt;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(note.content);
      toast({
        title: "Copied to clipboard",
        status: "success",
        duration: 1500,
        position: "bottom-right",
        isClosable: true,
      });
    } catch {
      toast({
        title: "Couldn't copy note",
        status: "error",
        duration: 2000,
        position: "bottom-right",
        isClosable: true,
      });
    }
  };

  return (
    <Card
      bg="surface"
      borderWidth="1px"
      borderColor="borderSubtle"
      borderRadius="xl"
      boxShadow="sm"
      transition="transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease"
      _hover={{
        transform: { base: "none", md: "translateY(-2px)" },
        boxShadow: "md",
        borderColor: "brand.300",
      }}
    >
      <CardBody p={4} display="flex" flexDirection="column" gap={3}>
        <Flex align="center" justify="space-between" gap={2}>
          <Tooltip label={formatFullDate(timestamp)} closeDelay={150}>
            <HStack spacing={1.5} color="textSecondary" fontSize="xs">
              <TimeIcon boxSize={3} />
              <Text>
                {note.updatedAt ? "Edited " : ""}
                {formatRelativeTime(timestamp)}
              </Text>
            </HStack>
          </Tooltip>
          <HStack spacing={1}>
            <Tooltip label="Copy note" closeDelay={150}>
              <IconButton
                aria-label="copy note"
                icon={<CopyIcon boxSize={3.5} />}
                onClick={handleCopy}
                size="xs"
                variant="ghost"
                color="textSecondary"
                _hover={{ color: "textPrimary", bg: "surfaceMuted" }}
              />
            </Tooltip>
            <Tooltip label="Delete note" closeDelay={150}>
              <IconButton
                aria-label="delete note"
                icon={<DeleteIcon boxSize={3.5} />}
                onClick={() => onDelete(note.id)}
                size="xs"
                variant="ghost"
                color="textSecondary"
                _hover={{ color: "red.500", bg: deleteHoverBg }}
              />
            </Tooltip>
          </HStack>
        </Flex>

        <Editable
          value={note.content}
          submitOnBlur
          onSubmit={(value) => onSave(note.id, value)}
          onChange={(value) => onChange(note.id, value)}
          textColor="textPrimary"
          flex={1}
          display="flex"
          flexDirection="column"
        >
          <EditablePreview
            whiteSpace="pre-wrap"
            wordBreak="break-word"
            minH="96px"
            fontSize="sm"
            lineHeight="1.6"
            py={1}
            px={2}
            borderRadius="md"
            _hover={{ bg: "surfaceMuted" }}
          />
          <EditableTextarea
            minH="140px"
            fontSize="sm"
            lineHeight="1.6"
            bg="surfaceMuted"
            borderColor="borderSubtle"
            color="textPrimary"
            resize="vertical"
            focusBorderColor="brand.500"
          />
        </Editable>
      </CardBody>
    </Card>
  );
}
