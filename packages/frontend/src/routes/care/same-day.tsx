import { createFileRoute } from '@tanstack/react-router'
import {
  Title,
  Box,
  Paper,
  Text,
  Group,
  Stack,
  Badge,
  Button,
  SimpleGrid,
  Alert,
  Card,
} from '@mantine/core'
import {
  IconClock,
  IconMapPin,
  IconPhone,
  IconCalendarPlus,
  IconInfoCircle,
} from '@tabler/icons-react'

export const Route = createFileRoute('/care/same-day')({
  component: SameDayCarePage,
})

const urgentCareLocations = [
  {
    id: '1',
    name: 'DataSalud Urgent Care - Downtown',
    address: '123 Health Street, Miami, FL 33101',
    phone: '(555) 123-4567',
    waitTime: '15 min',
    status: 'Open',
    hours: '8:00 AM - 10:00 PM',
    distance: '0.5 miles',
    services: ['X-Ray', 'Lab', 'Pharmacy'],
  },
  {
    id: '2',
    name: 'DataSalud Urgent Care - Brickell',
    address: '456 Medical Ave, Miami, FL 33129',
    phone: '(555) 234-5678',
    waitTime: '25 min',
    status: 'Open',
    hours: '8:00 AM - 10:00 PM',
    distance: '1.2 miles',
    services: ['X-Ray', 'Lab'],
  },
  {
    id: '3',
    name: 'DataSalud Urgent Care - Coral Gables',
    address: '789 Care Blvd, Coral Gables, FL 33134',
    phone: '(555) 345-6789',
    waitTime: '10 min',
    status: 'Open',
    hours: '7:00 AM - 11:00 PM',
    distance: '3.5 miles',
    services: ['X-Ray', 'Lab', 'Pharmacy', 'CT Scan'],
  },
]

const virtualCareOptions = [
  {
    title: 'Video Visit',
    description: 'Connect with a provider via video call',
    waitTime: '~5 min',
    price: '$49',
  },
  {
    title: 'Chat with Nurse',
    description: 'Get quick answers from a registered nurse',
    waitTime: 'Instant',
    price: 'Free',
  },
]

function SameDayCarePage() {
  return (
    <Box>
      <Title order={2} fw={700} mb="md">
        Same-Day Care
      </Title>

      <Alert
        icon={<IconInfoCircle size={18} />}
        color="blue"
        variant="light"
        mb="xl"
      >
        For life-threatening emergencies, please call 911 or visit the nearest
        emergency room.
      </Alert>

      {/* Virtual Care Options */}
      <Title order={4} mb="md">
        Virtual Care - Available Now
      </Title>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" mb="xl">
        {virtualCareOptions.map((option) => (
          <Card key={option.title} shadow="sm" padding="lg" radius="md" withBorder>
            <Group justify="space-between" mb="sm">
              <Text fw={600}>{option.title}</Text>
              <Badge color="green" variant="light">
                {option.price}
              </Badge>
            </Group>
            <Text size="sm" c="dimmed" mb="md">
              {option.description}
            </Text>
            <Group justify="space-between" align="center">
              <Group gap="xs">
                <IconClock size={16} color="var(--mantine-color-gray-6)" />
                <Text size="sm" c="dimmed">
                  Wait: {option.waitTime}
                </Text>
              </Group>
              <Button size="sm">Start Now</Button>
            </Group>
          </Card>
        ))}
      </SimpleGrid>

      {/* Urgent Care Locations */}
      <Title order={4} mb="md">
        Urgent Care Locations Near You
      </Title>
      <Stack gap="md">
        {urgentCareLocations.map((location) => (
          <Paper
            key={location.id}
            shadow="xs"
            p="lg"
            radius="md"
            withBorder
          >
            <Group justify="space-between" wrap="nowrap" align="flex-start">
              <Stack gap="sm" style={{ flex: 1 }}>
                <Group justify="space-between">
                  <Group gap="sm">
                    <Text fw={600} size="lg">
                      {location.name}
                    </Text>
                    <Badge color="green" variant="light">
                      {location.status}
                    </Badge>
                  </Group>
                  <Badge
                    size="lg"
                    variant="filled"
                    color={
                      parseInt(location.waitTime) <= 15
                        ? 'green'
                        : parseInt(location.waitTime) <= 30
                          ? 'yellow'
                          : 'orange'
                    }
                    leftSection={<IconClock size={14} />}
                  >
                    {location.waitTime} wait
                  </Badge>
                </Group>

                <Group gap="lg">
                  <Group gap="xs">
                    <IconMapPin size={16} color="var(--mantine-color-gray-6)" />
                    <Text size="sm" c="dimmed">
                      {location.address}
                    </Text>
                  </Group>
                  <Text size="sm" c="dimmed">
                    {location.distance}
                  </Text>
                </Group>

                <Group gap="lg">
                  <Group gap="xs">
                    <IconPhone size={16} color="var(--mantine-color-gray-6)" />
                    <Text size="sm" c="dimmed">
                      {location.phone}
                    </Text>
                  </Group>
                  <Group gap="xs">
                    <IconClock size={16} color="var(--mantine-color-gray-6)" />
                    <Text size="sm" c="dimmed">
                      {location.hours}
                    </Text>
                  </Group>
                </Group>

                <Group gap="xs">
                  {location.services.map((service) => (
                    <Badge key={service} variant="outline" color="gray" size="sm">
                      {service}
                    </Badge>
                  ))}
                </Group>
              </Stack>

              <Stack gap="xs">
                <Button leftSection={<IconCalendarPlus size={16} />}>
                  Check In Online
                </Button>
                <Button variant="light" leftSection={<IconMapPin size={16} />}>
                  Get Directions
                </Button>
              </Stack>
            </Group>
          </Paper>
        ))}
      </Stack>
    </Box>
  )
}

