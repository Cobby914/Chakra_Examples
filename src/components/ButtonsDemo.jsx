import React from 'react'
import { Stack, Button } from '@chakra-ui/react'

export default function ButtonsDemo() {
  return (
    <Stack direction={{ base: 'column', sm: 'row' }} spacing={4}>
      <Button colorScheme="blue">Primary</Button>
      <Button variant="outline" colorScheme="blue">Outline</Button>
      <Button variant="ghost" colorScheme="blue">Ghost</Button>
      <Button isDisabled>Disabled</Button>
    </Stack>
  )
}
