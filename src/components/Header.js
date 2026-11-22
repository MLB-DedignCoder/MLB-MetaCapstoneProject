import { Box, HStack, Image } from '@chakra-ui/react';

const Header = () => {
    return (
        <Box backgroundColor="#FFFFFF" p="4" fontWeight="bold">
            <HStack spacing="4" justifyContent="space-between" maxWidth="1024px" margin="0 auto">
                <Image src="Asset 20@4x.png" alt="Little Lemon Logo" width="auto" height="100px" />
                <a href="#Home">Home</a>
                <a href="#About">About</a>
                <a href="#Menu">Menu</a>
                <a href="#Reservations">Reservations</a>
                <a href="#OrderOnline">Order Online</a>
                <a href="#Login">Login</a>
            </HStack>
        </Box>
    );
};

export default Header;