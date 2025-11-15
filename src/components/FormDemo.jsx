import React from 'react'
import { Box, Stack, Input, Button, Text } from '@chakra-ui/react'

export default function FormDemo() {
  return (
    <Box bg="white" p={6} borderRadius="md" boxShadow="sm" maxW="md">
      <Stack as="form" spacing={4}>
        <Text fontWeight="medium">Simple Contact Form</Text>
        <Input placeholder="Name" />
        <Input placeholder="Email" type="email" />
        <Input placeholder="Message" />
        <Button type="submit" colorScheme="teal">Submit</Button>
      </Stack>
    </Box>
  )
}
