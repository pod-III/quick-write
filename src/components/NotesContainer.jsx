import { useCallback, useMemo, useRef, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Flex,
  Grid,
  GridItem,
  Heading,
  HStack,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  Select,
  Stack,
  Text,
} from "@chakra-ui/react";
import { CloseIcon, SearchIcon } from "@chakra-ui/icons";
import NoteCard from "./NoteCard";
import { NoteComposer } from "./NoteComposer";
import { DeleteNoteDialog } from "./DeleteNoteDialog";
import { useNotes } from "../hooks/useNotes";
import { useHotkey } from "../hooks/useHotkey";

export function NotesContainer() {
  const { notes, addNote, updateNote, saveNote, removeNote } = useNotes();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");
  const [deleteId, setDeleteId] = useState(null);
  const searchRef = useRef(null);

  useHotkey({ key: "/" }, () => searchRef.current?.focus());

  const visibleNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? notes.filter((note) => note.content.toLowerCase().includes(q))
      : notes;
    return [...filtered].sort((a, b) => {
      if (sort === "oldest") return a.createdAt - b.createdAt;
      if (sort === "edited") {
        return (b.updatedAt ?? b.createdAt) - (a.updatedAt ?? a.createdAt);
      }
      return b.createdAt - a.createdAt;
    });
  }, [notes, query, sort]);

  const requestDelete = useCallback((id) => setDeleteId(id), []);
  const closeDeleteDialog = useCallback(() => setDeleteId(null), []);

  const confirmDelete = useCallback(() => {
    if (deleteId !== null) {
      removeNote(deleteId);
    }
  }, [deleteId, removeNote]);

  const deletePreview = useMemo(() => {
    if (deleteId === null) return "";
    return notes.find((note) => note.id === deleteId)?.content ?? "";
  }, [deleteId, notes]);

  return (
    <>
      <DeleteNoteDialog
        isOpen={deleteId !== null}
        onClose={closeDeleteDialog}
        onConfirm={confirmDelete}
        preview={deletePreview}
      />

      <Stack spacing={{ base: 6, md: 8 }}>
        <Box>
          <Heading
            as="h1"
            size={{ base: "md", md: "lg" }}
            letterSpacing="tight"
            mb={1}
          >
            Capture a thought
          </Heading>
          <Text fontSize="sm" color="textSecondary">
            Write it down before it slips away. Everything saves automatically.
          </Text>
        </Box>

        <NoteComposer onAdd={addNote} />

        <Box as="section" aria-label="Your notes">
          <Flex
            align={{ base: "stretch", sm: "center" }}
            justify="space-between"
            direction={{ base: "column", sm: "row" }}
            gap={3}
            mb={4}
          >
            <HStack spacing={2}>
              <Heading as="h2" size="sm">
                Your notes
              </Heading>
              <Badge
                colorScheme="brand"
                variant="subtle"
                borderRadius="full"
                px={2}
              >
                {notes.length}
              </Badge>
            </HStack>

            <HStack spacing={2} flexWrap="wrap">
              <InputGroup size="sm" maxW={{ base: "100%", sm: "240px" }} w="100%">
                <InputLeftElement pointerEvents="none" color="textSecondary">
                  <SearchIcon boxSize={3.5} />
                </InputLeftElement>
                <Input
                  ref={searchRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setQuery("");
                  }}
                  placeholder="Search notes... (/)"
                  aria-label="Search notes"
                  bg="surface"
                  borderColor="borderSubtle"
                  borderRadius="lg"
                  _placeholder={{ color: "textSecondary" }}
                />
                {query ? (
                  <InputRightElement>
                    <IconButton
                      aria-label="Clear search"
                      icon={<CloseIcon boxSize={2.5} />}
                      size="xs"
                      variant="ghost"
                      color="textSecondary"
                      onClick={() => setQuery("")}
                    />
                  </InputRightElement>
                ) : null}
              </InputGroup>

              <Select
                size="sm"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort notes"
                maxW={{ base: "100%", sm: "170px" }}
                bg="surface"
                borderColor="borderSubtle"
                borderRadius="lg"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="edited">Recently edited</option>
              </Select>
            </HStack>
          </Flex>

          {notes.length === 0 ? (
            <EmptyState
              title="No notes yet"
              description="Your thoughts will show up here. Add your first note above to get started."
            />
          ) : visibleNotes.length === 0 ? (
            <EmptyState
              title="No matching notes"
              description={`Nothing matches “${query.trim()}”. Try a different phrase.`}
              action={
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setQuery("")}
                  borderColor="borderSubtle"
                >
                  Clear search
                </Button>
              }
            />
          ) : (
            <Grid
              templateColumns={{
                base: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
                lg: "repeat(3, minmax(0, 1fr))",
                xl: "repeat(4, minmax(0, 1fr))",
              }}
              gap={4}
            >
              {visibleNotes.map((note) => (
                <GridItem key={note.id} minW={0}>
                  <NoteCard
                    note={note}
                    onSave={saveNote}
                    onChange={updateNote}
                    onDelete={requestDelete}
                  />
                </GridItem>
              ))}
            </Grid>
          )}
        </Box>
      </Stack>
    </>
  );
}

function EmptyState({ title, description, action }) {
  return (
    <Box
      borderWidth="1px"
      borderStyle="dashed"
      borderColor="borderSubtle"
      borderRadius="2xl"
      bg="surface"
      px={6}
      py={{ base: 10, md: 14 }}
      textAlign="center"
    >
      <Stack spacing={2} align="center">
        <Text fontWeight="semibold" fontSize="md">
          {title}
        </Text>
        <Text fontSize="sm" color="textSecondary" maxW="360px">
          {description}
        </Text>
        {action ? <Box pt={2}>{action}</Box> : null}
      </Stack>
    </Box>
  );
}
