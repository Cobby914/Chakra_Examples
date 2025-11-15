import React from 'react'
import { SimpleGrid, Card, CardHeader, CardBody, CardFooter, Heading, Text, Button } from '@chakra-ui/react'

export default function CardsDemo() {
  return (
    <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
      <Card>
        <CardHeader><Heading size="md">Basic Card</Heading></CardHeader>
        <CardBody><Text>This is a simple Card component.</Text></CardBody>
        <CardFooter><Button size="sm" colorScheme="blue">Learn more</Button></CardFooter>
      </Card>

      <Card>
        <CardHeader><Heading size="md">Another Card</Heading></CardHeader>
        <CardBody><Text>Cards group related information.</Text></CardBody>
        <CardFooter><Button size="sm" variant="outline" colorScheme="blue">Details</Button></CardFooter>
      </Card>

      <Card>
        <CardHeader><Heading size="md">Call to Action</Heading></CardHeader>
        <CardBody><Text>Use Card with Buttons and Stack.</Text></CardBody>
        <CardFooter><Button size="sm" colorScheme="teal">Get started</Button></CardFooter>
      </Card>
    </SimpleGrid>
  )
}
