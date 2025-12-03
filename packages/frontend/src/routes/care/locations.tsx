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
  TextInput,
  Select,
  ThemeIcon,
} from '@mantine/core'
import {
  IconSearch,
  IconMapPin,
  IconPhone,
  IconClock,
  IconBuilding,
  IconStethoscope,
  IconHeartbeat,
  IconEye,
  IconBone,
} from '@tabler/icons-react'
import { useState } from 'react'

export const Route = createFileRoute('/care/locations')({
  component: BrowseLocationsPage,
})

const locations = [
  {
    id: '1',
    name: 'DataSalud Medical Center',
    type: 'Hospital',
    address: '100 Hospital Drive, Miami, FL 33101',
    phone: '(555) 100-2000',
    hours: 'Open 24/7',
    distance: '0.8 miles',
    departments: ['Emergency', 'Surgery', 'Cardiology', 'Oncology'],
    icon: IconBuilding,
  },
  {
    id: '2',
    name: 'DataSalud Primary Care - Downtown',
    type: 'Primary Care',
    address: '123 Health Street, Miami, FL 33101',
    phone: '(555) 123-4567',
    hours: 'Mon-Fri: 8AM-6PM',
    distance: '0.5 miles',
    departments: ['Family Medicine', 'Pediatrics', 'Internal Medicine'],
    icon: IconStethoscope,
  },
  {
    id: '3',
    name: 'DataSalud Cardiology Center',
    type: 'Specialty Center',
    address: '200 Heart Way, Miami, FL 33129',
    phone: '(555) 200-3000',
    hours: 'Mon-Fri: 7AM-5PM',
    distance: '1.5 miles',
    departments: ['Cardiology', 'Cardiac Surgery', 'Electrophysiology'],
    icon: IconHeartbeat,
  },
  {
    id: '4',
    name: 'DataSalud Eye Institute',
    type: 'Specialty Center',
    address: '300 Vision Lane, Coral Gables, FL 33134',
    phone: '(555) 300-4000',
    hours: 'Mon-Sat: 8AM-6PM',
    distance: '2.3 miles',
    departments: ['Ophthalmology', 'Optometry', 'LASIK Center'],
    icon: IconEye,
  },
  {
    id: '5',
    name: 'DataSalud Orthopedic & Sports Medicine',
    type: 'Specialty Center',
    address: '400 Athletic Blvd, Miami, FL 33125',
    phone: '(555) 400-5000',
    hours: 'Mon-Fri: 7AM-7PM',
    distance: '3.1 miles',
    departments: ['Orthopedics', 'Sports Medicine', 'Physical Therapy'],
    icon: IconBone,
  },
]

const locationTypes = [
  'All Locations',
  'Hospital',
  'Primary Care',
  'Specialty Center',
  'Urgent Care',
  'Imaging Center',
  'Laboratory',
]

function BrowseLocationsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<string | null>('All Locations')

  const filteredLocations = locations.filter((location) => {
    const matchesSearch =
      location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      location.address.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType =
      typeFilter === 'All Locations' || location.type === typeFilter
    return matchesSearch && matchesType
  })

  return (
    <Box>
      <Title order={2} fw={700} mb="md">
        Browse Locations
      </Title>
      <Text size="sm" c="dimmed" mb="xl">
        Find DataSalud facilities near you
      </Text>

      {/* Search and Filters */}
      <Paper shadow="xs" p="md" radius="md" withBorder mb="xl">
        <Group gap="md">
          <TextInput
            placeholder="Search by name or address..."
            leftSection={<IconSearch size={16} />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ flex: 1 }}
          />
          <Select
            placeholder="Filter by type"
            data={locationTypes}
            value={typeFilter}
            onChange={setTypeFilter}
            w={200}
          />
        </Group>
      </Paper>

      {/* Results */}
      <Text size="sm" c="dimmed" mb="md">
        {filteredLocations.length} location
        {filteredLocations.length !== 1 ? 's' : ''} found
      </Text>

      <Stack gap="md">
        {filteredLocations.map((location) => (
          <Paper
            key={location.id}
            shadow="xs"
            p="lg"
            radius="md"
            withBorder
          >
            <Group justify="space-between" wrap="nowrap" align="flex-start">
              <Group gap="md" wrap="nowrap" align="flex-start">
                <ThemeIcon size={56} radius="md" variant="light" color="blue">
                  <location.icon size={28} />
                </ThemeIcon>
                <Stack gap="xs">
                  <Group gap="sm">
                    <Text fw={600} size="lg">
                      {location.name}
                    </Text>
                    <Badge variant="light" color="blue">
                      {location.type}
                    </Badge>
                  </Group>

                  <Group gap="lg">
                    <Group gap="xs">
                      <IconMapPin size={16} color="var(--mantine-color-gray-6)" />
                      <Text size="sm" c="dimmed">
                        {location.address}
                      </Text>
                    </Group>
                    <Text size="sm" c="blue" fw={500}>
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

                  <Group gap="xs" mt={4}>
                    {location.departments.map((dept) => (
                      <Badge
                        key={dept}
                        variant="outline"
                        color="gray"
                        size="sm"
                      >
                        {dept}
                      </Badge>
                    ))}
                  </Group>
                </Stack>
              </Group>

              <Stack gap="xs">
                <Button>Schedule Visit</Button>
                <Button variant="light" leftSection={<IconMapPin size={16} />}>
                  Directions
                </Button>
                <Button variant="subtle" leftSection={<IconPhone size={16} />}>
                  Call
                </Button>
              </Stack>
            </Group>
          </Paper>
        ))}
      </Stack>
    </Box>
  )
}

