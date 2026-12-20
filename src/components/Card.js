import { Heading, Text, Flex, HStack, VStack, Box, Image } from '@chakra-ui/react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"; 
import { faPersonBiking } from "@fortawesome/free-solid-svg-icons"; 

const Card = ({ name, price, description, image }) => {
    return (
        <Box maxW="260px" maxH="680px" borderTopRadius="16px" boxShadow="0px 4px 4px rgba(0, 0, 0, 0.25)" backgroundColor="#EDEFEE">
            <VStack>
                <Image maxH="195px" width="100%" borderTopRadius="16px" src={image} alt={name} />
                <VStack alignItems="flex-start" padding="20px" justifyContent="space-between" height="239px">
                    <Flex justifyContent="space-between" width="100%">
                        <Heading fontFamily="Markazi Text" fontSize="24px">
                            {name}
                        </Heading>
                        <Text fontFamily="Karla, sans-serif" fontWeight="medium" fontSize="18px" color="#EE9972">
                            {price}
                        </Text>
                    </Flex>
                    <Text fontFamily="Karla, sans-serif" fontWeight="regular" fontSize="15px" color="#495E57" lineHeight="auto">
                        {description}
                    </Text>
                    <HStack spacing="6px" mt="auto">
                        <Text fontFamily="Karla, sans-serif" fontWeight="semibold" fontSize="14px">
                            Order a Delivery
                        </Text>
                        <FontAwesomeIcon icon={faPersonBiking} />
                    </HStack>
                </VStack>
            </VStack>
        </Box>
    );
}
export default Card;