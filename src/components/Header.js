import { Box, Flex, HStack, Image } from '@chakra-ui/react';

const Header = () => {
    return (
        <Box backgroundColor="#FFFFFF" p="4">
            <Flex align="center" justifyContent="space-between" maxWidth="1024px" margin="0 auto">
                <Flex align="center" gap="2">
                    <Image src="Asset 20@4x.png" alt="Little Lemon Logo" width="auto" height="100px" />
                </Flex>
                <HStack spacing="6" fontFamily="Karla, sans-serif" fontSize="17px"  fontWeight="semibold" lineHeight="0">
                    <a href="#Home">Home</a>
                    <a href="#About">About</a>
                    <a href="#Menu">Menu</a>
                    <a href="#Reservations">Reservations</a>
                    <a href="#OrderOnline">Order Online</a>
                    <a href="#Login">Login</a>
                </HStack>
            </Flex>
        </Box>
    );
};

export default Header;