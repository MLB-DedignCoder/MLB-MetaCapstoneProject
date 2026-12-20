import { Box, HStack, Flex, Image, Heading, Text, Button } from '@chakra-ui/react';
import heroImage from '../restaurantfood1.jpg';

const HeroSection = () => {
    return (
        <Box backgroundColor="#495E57" p="4">
            <HStack spacing="2" alignItems="center" justifyContent="space-between" color="#FFFFFF" maxWidth="1024px" margin="0 auto">
               <section spacing="2">
                    <Heading as="h1" fontFamily="Markazi Text" color="#F4CE14" fontSize="64px" fontWeight="700" lineHeight="0">
                        Little Lemon
                    </Heading>
                    <Heading as="h2" fontFamily="Markazi Text" fontSize="40px" fontWeight="400" lineHeight="2">
                        New Jersey
                    </Heading>
                    <Text fontFamily="Karla, sans-serif" fontSize="20px" lineHeight="1.5">
                        <p>We are a family owned<br />Mediterranean restaurant,<br />focused on traditional<br />recipes served with a modern<br />twist.</p>
                    </Text>
                    <Button backgroundColor="#F4CE14" color="#333333" fontFamily="Karla, sans-serif" fontSize="18px" fontWeight="bold" lineHeight="0" borderRadius="16px" padding="35px 39px" marginTop="28px">Reserve a Table</Button>
                </section>
                <section>
                <Flex align="center" gap="2">
                    <Image src={heroImage} alt="Little Lemon Dish" width="auto" height="450px" borderRadius="16px" />
                </Flex>
                </section>
            </HStack>
         </Box>
    );
};

export default HeroSection;