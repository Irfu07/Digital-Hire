import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Flex,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Stack,
  IconButton,
  useDisclosure,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  Text,
  Input,
  InputGroup,
  InputLeftElement,
  Avatar,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  useColorMode,
  useToast,
  Divider,
} from "@chakra-ui/react";

import {
  HamburgerIcon,
  ChevronDownIcon,
  SearchIcon,
  BellIcon,
  MoonIcon,
  SunIcon,
} from "@chakra-ui/icons";

import { Link as RouterLink } from "react-router-dom";
import API from "../Services/axios";

const Navbar = () => {
  const mobile = useDisclosure();
  const upload = useDisclosure();

  const { colorMode, toggleColorMode } = useColorMode();
  const toast = useToast();

  const [counts, setCounts] = useState({
    categories: {},
    types: {},
    total: 0,
  });

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // 📊 fetch job counts
  useEffect(() => {
    API.get("/jobs/counts")
      .then((res) => setCounts(res.data))
      .catch(() => console.log("failed to load counts"));
  }, []);

  // 📉 scroll shrink
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 📤 upload resume + match jobs
  const handleUpload = async () => {
    if (!file) {
      toast({ title: "Select a file first", status: "warning" });
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("resume", file);

      const res = await API.post("/resume/upload-and-match", formData);

      toast({
        title: "Resume uploaded",
        description: "Jobs matched successfully",
        status: "success",
      });

      console.log("Matched Jobs:", res.data);

      upload.onClose();
      setFile(null);
    } catch (err) {
      toast({ title: "Upload failed", status: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      w="100%"
      h={scrolled ? "60px" : "72px"}
      position="fixed"
      top="0"
      left="0"
      bg={colorMode === "light" ? "white" : "gray.900"}
      zIndex="999"
      boxShadow="sm"
      transition="all 0.3s ease"
    >
      <Flex
        w="100%"
        maxW="1400px"
        mx="auto"
        px={{ base: 4, md: 6, lg: 8 }}
        h="100%"
        align="center"
        justify="space-between"
      >

        {/* LEFT */}
        <Flex align="center" gap={6}>

          {/* LOGO */}
          <Box as={RouterLink} to="/">
            <Text fontWeight="800">
              <Text as="span" color="#457eff">Digital</Text>
              <Text as="span" color="#ff7555">Hire</Text>
            </Text>
          </Box>

          {/* SEARCH */}
          <InputGroup display={{ base: "none", md: "flex" }} w="280px">
            <InputLeftElement children={<SearchIcon color="gray.400" />} />
            <Input placeholder="Search jobs..." borderRadius="full" />
          </InputGroup>

          {/* DESKTOP MENU */}
          <Stack direction="row" spacing={3} display={{ base: "none", md: "flex" }}>

            <Button as={RouterLink} to="/" variant="ghost">
              Home
            </Button>

            <Button variant="ghost" onClick={upload.onOpen}>
              Upload Resume
            </Button>

            {/* JOBS MENU */}
            <Menu>
              <MenuButton as={Button} variant="ghost" rightIcon={<ChevronDownIcon />}>
                Jobs
              </MenuButton>

              <MenuList>

                <Text px="3" fontSize="sm" fontWeight="bold" color="gray.500">
                  By Category
                </Text>

                <MenuItem as={RouterLink} to="/jobs?category=IT">
                  💻 IT ({counts.categories.IT || 0})
                </MenuItem>

                <MenuItem as={RouterLink} to="/jobs?category=Data">
                  📊 Data ({counts.categories.Data || 0})
                </MenuItem>

                <MenuItem as={RouterLink} to="/jobs?category=Marketing">
                  📢 Marketing ({counts.categories.Marketing || 0})
                </MenuItem>

                <MenuItem as={RouterLink} to="/jobs?category=Design">
                  🎨 Design ({counts.categories.Design || 0})
                </MenuItem>

                <MenuItem as={RouterLink} to="/jobs?category=Finance">
                  💰 Finance
                </MenuItem>

                <Divider my="2" />

                <Text px="3" fontSize="sm" fontWeight="bold" color="gray.500">
                  By Type
                </Text>

                <MenuItem as={RouterLink} to="/jobs?type=remote">
                  🌍 Remote
                </MenuItem>

                <MenuItem as={RouterLink} to="/jobs?type=internship">
                  🎓 Internship
                </MenuItem>

                <MenuItem as={RouterLink} to="/jobs?type=fulltime">
                  🧑‍💼 Full Time
                </MenuItem>

                <Divider my="2" />

                <MenuItem as={RouterLink} to="/jobs">
                  🔍 All Jobs ({counts.total})
                </MenuItem>

              </MenuList>
            </Menu>

            {/* COMPANIES MENU */}
            <Menu>
  <MenuButton as={Button} variant="ghost" rightIcon={<ChevronDownIcon />}>
    Companies
  </MenuButton>

  <MenuList>

    <MenuItem as={RouterLink} to="/company/Google">
      Google
    </MenuItem>

    <MenuItem as={RouterLink} to="/company/Amazon">
      Amazon
    </MenuItem>

    <MenuItem as={RouterLink} to="/company/Microsoft">
      Microsoft
    </MenuItem>

    <MenuItem as={RouterLink} to="/company/Meta">
      Meta
    </MenuItem>

    <MenuItem as={RouterLink} to="/company/TCS">
      TCS
    </MenuItem>

    <MenuItem as={RouterLink} to="/company/Infosys">
      Infosys
    </MenuItem>

  </MenuList>
</Menu>

          </Stack>
        </Flex>

        {/* RIGHT */}
        <Flex align="center" gap={3}>

          <IconButton
            icon={colorMode === "light" ? <MoonIcon /> : <SunIcon />}
            onClick={toggleColorMode}
            variant="ghost"
          />

          <IconButton icon={<BellIcon />} variant="ghost" />

          <Menu>
            <MenuButton>
              <Avatar size="sm" name="User" />
            </MenuButton>
            <MenuList>
              <MenuItem>Profile</MenuItem>
              <MenuItem>Logout</MenuItem>
            </MenuList>
          </Menu>

          <IconButton
            display={{ base: "flex", md: "none" }}
            icon={<HamburgerIcon />}
            onClick={mobile.onOpen}
            variant="ghost"
          />
        </Flex>
      </Flex>

      {/* MOBILE DRAWER */}
      <Drawer isOpen={mobile.isOpen} placement="right" onClose={mobile.onClose}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader>Menu</DrawerHeader>

          <DrawerBody>
            <Stack spacing={4}>
              <Button as={RouterLink} to="/">Home</Button>
              <Button onClick={upload.onOpen}>Upload Resume</Button>
              <Button as={RouterLink} to="/jobs">Jobs</Button>
              <Button as={RouterLink} to="/companies">Companies</Button>
            </Stack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      {/* UPLOAD RESUME MODAL */}
      <Modal isOpen={upload.isOpen} onClose={upload.onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Upload Resume</ModalHeader>
          <ModalCloseButton />

          <ModalBody pb={6}>
            <Text mb={3}>Upload resume for AI job matching</Text>

            <Input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setFile(e.target.files[0])}
              mb={4}
            />

            <Button
              w="100%"
              colorScheme="blue"
              onClick={handleUpload}
              isLoading={loading}
            >
              Upload & Match Jobs
            </Button>
          </ModalBody>
        </ModalContent>
      </Modal>

    </Box>
  );
};

export default Navbar;