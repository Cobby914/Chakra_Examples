import React from 'react'
import { Box, Heading, Text, Stack } from '@chakra-ui/react'

export default function Header() {
  return (
    <Box>
      <Stack spacing={2}>
        <Heading size="2xl">Chakra UI Basics</Heading>
        <Text color="gray.600">
          Examples of Box, Flex, Button, Input, Stack, Card, and Heading.
        </Text>
      </Stack>
    </Box>
  )
}
