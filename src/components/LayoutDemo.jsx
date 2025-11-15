import React from 'react'
import { Box, Flex, Stack, Text } from '@chakra-ui/react'

export default function LayoutDemo() {
  return (
    <Stack spacing={6}>
      <Box bg="purple.100" p={4} borderRadius="md">
        <Text><strong>Box:</strong> a basic layout component.</Text>
      </Box>

      <Flex bg="white" p={4} borderRadius="md" boxShadow="sm" justify="space-between" align="center">
        <Box bg="blue.100" p={3} borderRadius="md">Left</Box>
        <Box bg="green.100" p={3} borderRadius="md">Center</Box>
        <Box bg="red.100" p={3} borderRadius="md">Right</Box>
      </Flex>

      <Stack direction={{ base: 'column', md: 'row' }} spacing={4} bg="white" p={4} borderRadius="md" boxShadow="sm">
        <Box bg="yellow.100" p={3} borderRadius="md">Stack 1</Box>
        <Box bg="yellow.100" p={3} borderRadius="md">Stack 2</Box>
        <Box bg="yellow.100" p={3} borderRadius="md">Stack 3</Box>
      </Stack>
    </Stack>
  )
}
