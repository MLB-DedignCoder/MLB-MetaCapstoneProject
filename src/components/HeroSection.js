import { Box, HStack, Flex, Image, Heading } from '@chakra-ui/react';
import heroImage from '../restaurantfood1.jpg';

const HeroSection = () => {
    return (
        <Box backgroundColor="#495E57" p="4">
            <HStack spacing="2" justifyContent="space-between" color="#FFFFFF" maxWidth="1024px" margin="0 auto">
               <section>
                    <Heading as="h1" fontFamily="'Markazi Text', serif" fontSize="64px" fontWeight="bold">
                        Little Lemon
                    </Heading>
                    <Heading as="h2" fontFamily="'Markazi Text', serif" fontSize="40px" fontWeight="regular">
                        New Jersey
                    </Heading>
                    <p>We are a family owned<br />Mediterranean restaurant,<br />focused on traditional<br />recipes served with a modern<br />twist</p>
                </section>
                <section>
                <Flex align="center" gap="2">
                    <Image src={heroImage} alt="Little Lemon Dish" width="auto" height="390px" borderRadius="16px" />
                </Flex>
                </section>
            </HStack>
         </Box>
    );
};

export default HeroSection;