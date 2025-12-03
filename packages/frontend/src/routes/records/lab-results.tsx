import { createFileRoute } from '@tanstack/react-router'
import {
  Title,
  Text,
  Box,
  Group,
  Button,
  Menu,
  Paper,
  Stack,
  Alert,
  ThemeIcon,
  ActionIcon,
} from '@mantine/core'
import {
  IconChevronDown,
  IconDownload,
  IconTestPipe,
  IconInfoCircle,
  IconCalendar,
} from '@tabler/icons-react'

export const Route = createFileRoute('/records/lab-results')({
  component: LabResultsPage,
})

// Mock data for lab results
const labResults = [
  {
    date: 'February 5, 2024',
    results: [
      {
        id: '1',
        name: 'COMPREHENSIVE METABOLIC PANEL',
        provider: 'Dr. Smith',
        lastUpdate: '02/05/2024',
      },
      {
        id: '2',
        name: 'COMPLETE BLOOD COUNT (CBC)',
        provider: 'Dr. Smith',
        lastUpdate: '02/05/2024',
      },
    ],
  },
  {
    date: 'January 20, 2024',
    results: [
      {
        id: '3',
        name: 'LIPID PANEL',
        provider: 'Dr. Johnson',
        lastUpdate: '01/20/2024',
      },
    ],
  },
]

interface ResultCardProps {
  name: string
  provider: string
  lastUpdate: string
}

function ResultCard({ name, provider, lastUpdate }: ResultCardProps) {
  return (
    <Paper
      shadow="xs"
      p="md"
      radius="md"
      withBorder
      style={{ cursor: 'pointer' }}
    >
      <Group justify="space-between" wrap="nowrap">
        <Group gap="md" wrap="nowrap">
          <ThemeIcon size={44} radius="md" variant="light" color="green">
            <IconTestPipe size={24} />
          </ThemeIcon>
          <Stack gap={2}>
            <Text fw={600} c="green.7" size="sm">
              {name}
            </Text>
            <Group gap="xs">
              <Text size="xs" c="dimmed">
                <Text span fw={500}>Provider:</Text> {provider}
              </Text>
            </Group>
            <Group gap="xs">
              <Text size="xs" c="dimmed">
                <Text span fw={500}>Last Update:</Text> {lastUpdate}
              </Text>
            </Group>
          </Stack>
        </Group>
        <ActionIcon variant="subtle" color="blue" size="lg">
          <IconDownload size={20} />
        </ActionIcon>
      </Group>
    </Paper>
  )
}

function LabResultsPage() {
  return (
    <Box>
      <Title order={2} fw={700} mb="md">
        Lab Results
      </Title>

      <Text size="sm" c="dimmed" mb="lg">
        Showing records for <Text span fw={600} c="dark">Anthony Gonzalez</Text>
      </Text>

      <Group gap="md" mb="lg">
        <Menu shadow="md" width={200}>
          <Menu.Target>
            <Button
              variant="filled"
              leftSection={<IconTestPipe size={18} />}
              rightSection={<IconChevronDown size={14} />}
            >
              Lab Results
            </Button>
          </Menu.Target>
          <Menu.Dropdown>
            <Menu.Item>All Results</Menu.Item>
            <Menu.Item>Blood Tests</Menu.Item>
            <Menu.Item>Urine Tests</Menu.Item>
          </Menu.Dropdown>
        </Menu>

        <Group gap="xs">
          <Text size="sm" c="dimmed">Filter By:</Text>
          <Button
            variant="default"
            size="sm"
            leftSection={<IconCalendar size={16} />}
          >
            Date
          </Button>
        </Group>
      </Group>

      <Alert
        icon={<IconInfoCircle size={18} />}
        color="blue"
        variant="light"
        mb="xl"
      >
        Only the latest 24 months of records are displayed. To see previous time
        frames, please use the filter option.
      </Alert>

      <Stack gap="xl">
        {labResults.map((group) => (
          <Box key={group.date}>
            <Title order={5} fw={600} mb="md">
              {group.date}
            </Title>
            <Stack gap="md">
              {group.results.map((result) => (
                <ResultCard
                  key={result.id}
                  name={result.name}
                  provider={result.provider}
                  lastUpdate={result.lastUpdate}
                />
              ))}
            </Stack>
          </Box>
        ))}
      </Stack>

      <Text size="sm" c="dimmed" ta="center" mt="xl">
        There are no more results to view
      </Text>
    </Box>
  )
}

