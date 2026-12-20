import { Box, Button, Heading, Flex } from "@chakra-ui/react";
import Card from "./Card.js";

const entrees = [
    {
        name: "Greek Salad",
        price: "$12.99",
        description: "The famous Greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.",
        getImageSrc: () => require("./greek salad1.jpg"), 
    },
    {
        name: "Bruschetta",
        price: "$5.99",
        description: "Our Bruschetta is made with grilled bread that is smeared with garlic and seasoned with salt and olive oil.",
        getImageSrc: () => require("./bruschetta1.jpg")
    },
    {
        name: "Lemon Dessert",
        price: "$6.99",
        description: "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
        getImageSrc: () => require("./lemon dessert1.jpg")
    }
];

const HighlightSection = () => {
    return (
        <Box backgroundColor="#FFFFFF" p="10" spacing="10">
            <Flex align="center" justifyContent="space-between" maxWidth="1024px" margin="0 auto">
                <Heading as="h1" fontFamily="Markazi Text" fontSize="64px" fontWeight="700"  lineHeight="0">This week's specials</Heading>
                <Button backgroundColor="#F4CE14" color="#333333" fontFamily="Karla, sans-serif" fontSize="18px" fontWeight="bold" lineHeight="0" borderRadius="16px" padding="35px 39px">Online Menu</Button>
            </Flex>
            <Box 
                display="flex" 
                maxWidth="1024px" 
                paddingTop="10"
                margin="0 auto"
                gridTemplateColumns="repeat(3,minmax(0,1fr))" 
                gridGap="120"
            > 
                {entrees.map((entree) => ( 
                    <Card 
                        key={entree.name} 
                        name={entree.name} 
                        price={entree.price} 
                        description={entree.description} 
                        image={entree.getImageSrc()} 
                    /> 
                ))} 
            </Box> 
         </Box>
    );
};

export default HighlightSection;