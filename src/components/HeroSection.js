import { Box, HStack } from '@chakra-ui/react';
const HeroSection = () => {
    return (
        <Box backgroundColor="#495E57" p="4">
            <HStack spacing="2" justifyContent="center" color="#FFFFFF">
               <section>
                    <p>Introduction</p>
                </section>
                <section>
                    <article>
                        <p>Hero Image</p>
                    </article>
                </section>
            </HStack>
         </Box>
    );
};

export default HeroSection;