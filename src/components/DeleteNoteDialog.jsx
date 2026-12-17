import { useRef } from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  Box,
  Button,
  Text,
} from "@chakra-ui/react";

export function DeleteNoteDialog({ isOpen, onClose, onConfirm, preview }) {
  const cancelRef = useRef();

  return (
    <AlertDialog
      isOpen={isOpen}
      leastDestructiveRef={cancelRef}
      onClose={onClose}
      closeOnOverlayClick
      isCentered
    >
      <AlertDialogOverlay bg="blackAlpha.600">
        <AlertDialogContent bg="surface" borderRadius="xl">
          <AlertDialogHeader fontSize="lg" fontWeight="bold">
            Delete this note?
          </AlertDialogHeader>

          <AlertDialogBody>
            <Text fontSize="sm" color="textSecondary" mb={3}>
              {"Are you sure? You can't undo this action afterwards."}
            </Text>
            {preview ? (
              <Box
                bg="surfaceMuted"
                borderWidth="1px"
                borderColor="borderSubtle"
                borderRadius="md"
                p={3}
                fontSize="sm"
                whiteSpace="pre-wrap"
                noOfLines={3}
                color="textPrimary"
              >
                {preview}
              </Box>
            ) : null}
          </AlertDialogBody>

          <AlertDialogFooter>
            <Button ref={cancelRef} onClick={onClose} variant="ghost">
              Cancel
            </Button>
            <Button
              colorScheme="red"
              onClick={() => {
                onConfirm();
                onClose();
              }}
              ml={3}
            >
              Delete
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialogOverlay>
    </AlertDialog>
  );
}
