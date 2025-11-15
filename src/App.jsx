import React from 'react'
import { Box, Stack, Heading, Divider } from '@chakra-ui/react'
import Header from './components/Header.jsx'
import LayoutDemo from './components/LayoutDemo.jsx'
import ButtonsDemo from './components/ButtonsDemo.jsx'
import FormDemo from './components/FormDemo.jsx'
import CardsDemo from './components/CardsDemo.jsx'

export default function App() {
  return (
    <Box minH="100vh" bg="gray.50" p={8}>
      <Header />
      <Stack spacing={10} mt={8}>
        <Box>
          <Heading size="md" mb={4}>Layout with Box, Flex & Stack</Heading>
          <LayoutDemo />
        </Box>
        <Divider />
        <Box>
          <Heading size="md" mb={4}>Buttons</Heading>
          <ButtonsDemo />
        </Box>
        <Divider />
        <Box>
          <Heading size="md" mb={4}>Simple Form (Input + Button + Stack)</Heading>
          <FormDemo />
        </Box>
        <Divider />
        <Box>
          <Heading size="md" mb={4}>Cards</Heading>
          <CardsDemo />
        </Box>
      </Stack>
    </Box>
  )
}
