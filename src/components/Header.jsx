import {
  Badge,
  HStack,
  IconButton,
  Image,
  Show,
  Tooltip,
  useColorMode,
  useColorModeValue,
} from "@chakra-ui/react";
import { InfoOutlineIcon, MoonIcon, SunIcon } from "@chakra-ui/icons";

export function Header({ onOpenInfo }) {
  const { colorMode, toggleColorMode } = useColorMode();
  const headerGradient = useColorModeValue(
    "linear(to-r, brand.600, brand.800)",
    "linear(to-r, #244C36, #12271B)"
  );

  return (
    <HStack
      as="header"
      position="sticky"
      top={0}
      zIndex={20}
      justify="space-between"
      px={{ base: 4, sm: 6 }}
      py={3}
      bgGradient={headerGradient}
      color="white"
      boxShadow="0 4px 20px rgba(0, 0, 0, 0.08)"
    >
      <HStack spacing={3} minW={0}>
        <Tooltip
          label="Your One-Stop for Spontaneous Ideas"
          aria-label="A Slogan"
          closeDelay={250}
        >
          <Image
            src="/logo.svg"
            alt="QuickWrite"
            h={{ base: "28px", sm: "34px" }}
            w="auto"
            draggable={false}
          />
        </Tooltip>
      </HStack>

      <HStack spacing={{ base: 1, sm: 2 }}>
        <Show above="sm">
          <Badge
            variant="outline"
            color="whiteAlpha.900"
            borderColor="whiteAlpha.400"
            fontWeight="medium"
            px={2}
            py={0.5}
            borderRadius="md"
          >
            Alt + I for info
          </Badge>
        </Show>
        <Tooltip label="About QuickWrite" closeDelay={150}>
          <IconButton
            aria-label="About QuickWrite"
            icon={<InfoOutlineIcon />}
            onClick={onOpenInfo}
            variant="ghost"
            color="white"
            _hover={{ bg: "whiteAlpha.200" }}
            _active={{ bg: "whiteAlpha.300" }}
          />
        </Tooltip>
        <Tooltip
          label={
            colorMode === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          closeDelay={150}
        >
          <IconButton
            aria-label={
              colorMode === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            icon={colorMode === "dark" ? <SunIcon /> : <MoonIcon />}
            onClick={toggleColorMode}
            variant="ghost"
            color="white"
            _hover={{ bg: "whiteAlpha.200" }}
            _active={{ bg: "whiteAlpha.300" }}
          />
        </Tooltip>
      </HStack>
    </HStack>
  );
}
