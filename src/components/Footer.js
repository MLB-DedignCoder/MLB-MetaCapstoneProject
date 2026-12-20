import { Box, HStack, VStack, Image, List, ListItem, Text } from '@chakra-ui/react';

const Footer = () => {
    return (
        <Box as="footer" p="10" bg="gray.100" fontFamily="Karla, sans-serif" fontSize="14px" color="gray.700">
            <HStack justifyContent="space-between" maxWidth="1024px" margin="0 auto">
                <HStack spacing="20" alignItems="flex-start">
                    <VStack spacing="2" alignItems="flex-start">
                        <Text fontWeight="bold">Doormat Navigation</Text>
                        <List spacing="1">
                            <ListItem><a href="#Home">Home</a></ListItem>
                            <ListItem><a href="#About">About</a></ListItem>
                            <ListItem><a href="#Menu">Menu</a></ListItem>
                            <ListItem><a href="#Reservations">Reservations</a></ListItem>
                            <ListItem><a href="#OrderOnline">Order Online</a></ListItem>
                            <ListItem><a href="#Login">Login</a></ListItem>
                        </List>
                    </VStack>
                    <VStack spacing="2" alignItems="flex-start">
                        <Text fontWeight="bold">Contact Info</Text>
                        <List spacing="1">
                            <ListItem>123 Main Street, City, State 12345</ListItem>
                            <ListItem>(123) 456-7890</ListItem>
                            <ListItem>info@littlelemon.com</ListItem>
                        </List>
                    </VStack>
                    <VStack spacing="2" alignItems="flex-start">
                        <Text fontWeight="bold">Social Media Links</Text>
                        <List spacing="1">
                            <ListItem><a href="https://www.facebook.com/littlelemon">Facebook</a></ListItem>
                            <ListItem><a href="https://www.instagram.com/littlelemon">Instagram</a></ListItem>
                            <ListItem><a href="https://www.x.com/littlelemon">X</a></ListItem>
                        </List>
                    </VStack>
                </HStack>
                <VStack spacing="10" alignItems="center">
                    <Image src="Asset 7@4x5.png" alt="© 2024 Little Lemon. All rights reserved." height="110px" width="auto" />
                    <Text>© 2024 Little Lemon. All rights reserved.</Text>
                </VStack>
            </HStack>
         </Box>
    );
};

export default Footer;