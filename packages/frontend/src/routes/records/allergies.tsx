import { createFileRoute } from '@tanstack/react-router'
import {
  Title,
  Box,
  Paper,
  Text,
  Group,
  ThemeIcon,
  Stack,
  Badge,
} from '@mantine/core'
import { IconAlertTriangle } from '@tabler/icons-react'

export const Route = createFileRoute('/records/allergies')({
  component: AllergiesPage,
})

// Mock data for allergies
const allergies = [
  {
    id: '1',
    name: 'Penicillin',
    reaction: 'Hives, Difficulty breathing',
    severity: 'High',
    reportedDate: '03/15/2020',
  },
  {
    id: '2',
    name: 'Peanuts',
    reaction: 'Anaphylaxis',
    severity: 'High',
    reportedDate: '06/22/2018',
  },
  {
    id: '3',
    name: 'Latex',
    reaction: 'Skin rash',
    severity: 'Moderate',
    reportedDate: '01/10/2022',
  },
]

interface AllergyCardProps {
  name: string
  reaction: string
  severity: string
  reportedDate: string
}

function AllergyCard({ name, reaction, severity, reportedDate }: AllergyCardProps) {
  const severityColor = severity === 'High' ? 'red' : severity === 'Moderate' ? 'orange' : 'yellow'

  return (
    <Paper shadow="xs" p="md" radius="md" withBorder>
      <Group justify="space-between" wrap="nowrap" align="flex-start">
        <Group gap="md" wrap="nowrap">
          <ThemeIcon size={44} radius="md" variant="light" color="red">
            <IconAlertTriangle size={24} />
          </ThemeIcon>
          <Stack gap={4}>
            <Group gap="sm">
              <Text fw={600} size="md">
                {name}
              </Text>
              <Badge color={severityColor} size="sm" variant="light">
                {severity}
              </Badge>
            </Group>
            <Text size="sm" c="dimmed">
              <Text span fw={500}>Reaction:</Text> {reaction}
            </Text>
            <Text size="xs" c="dimmed">
              Reported: {reportedDate}
            </Text>
          </Stack>
        </Group>
      </Group>
    </Paper>
  )
}

function AllergiesPage() {
  return (
    <Box>
      <Title order={2} fw={700} mb="md">
        Allergies
      </Title>

      <Text size="sm" c="dimmed" mb="xl">
        Review your recorded allergies and reactions. Please inform your healthcare provider if any information is missing or incorrect.
      </Text>

      <Stack gap="md">
        {allergies.map((allergy) => (
          <AllergyCard
            key={allergy.id}
            name={allergy.name}
            reaction={allergy.reaction}
            severity={allergy.severity}
            reportedDate={allergy.reportedDate}
          />
        ))}
      </Stack>
    </Box>
  )
}

