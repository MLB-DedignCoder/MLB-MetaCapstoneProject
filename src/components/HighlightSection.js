import { Box, VStack, HStack } from "@chakra-ui/react";

const HighlightSection = () => {
    return (
        <Box backgroundColor="#FFFFFF" p="4">
            <VStack spacing="4" justifyContent="center" maxWidth="1280px" margin="0 auto">
               <section>
                    <HStack spacing="4">
                        <p>Title</p>
                        <p>Button</p>
                    </HStack>
                </section>
                <section>
                    <HStack spacing="4">
                        <article>
                            <p>Card 1</p>
                        </article>
                        <article>
                            <p>Card 2</p>
                        </article>
                        <article>
                            <p>Card 3</p>
                        </article>
                        <article>
                            <p>Card 4</p>
                        </article>
                    </HStack>
                </section>
            </VStack>
         </Box>
    );
};

export default HighlightSection;