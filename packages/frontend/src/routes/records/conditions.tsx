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
import { IconHeartbeat } from '@tabler/icons-react'

export const Route = createFileRoute('/records/conditions')({
  component: HealthConditionsPage,
})

// Mock data for health conditions
const conditions = [
  {
    id: '1',
    name: 'Type 2 Diabetes Mellitus',
    status: 'Active',
    diagnosedDate: '05/12/2019',
    managedBy: 'Dr. Martinez',
  },
  {
    id: '2',
    name: 'Hypertension',
    status: 'Active',
    diagnosedDate: '03/08/2020',
    managedBy: 'Dr. Martinez',
  },
  {
    id: '3',
    name: 'Seasonal Allergies',
    status: 'Active',
    diagnosedDate: '04/15/2015',
    managedBy: 'Dr. Wilson',
  },
]

interface ConditionCardProps {
  name: string
  status: string
  diagnosedDate: string
  managedBy: string
}

function ConditionCard({ name, status, diagnosedDate, managedBy }: ConditionCardProps) {
  return (
    <Paper shadow="xs" p="md" radius="md" withBorder>
      <Group justify="space-between" wrap="nowrap" align="flex-start">
        <Group gap="md" wrap="nowrap">
          <ThemeIcon size={44} radius="md" variant="light" color="blue">
            <IconHeartbeat size={24} />
          </ThemeIcon>
          <Stack gap={4}>
            <Group gap="sm">
              <Text fw={600} size="md">
                {name}
              </Text>
              <Badge color={status === 'Active' ? 'green' : 'gray'} size="sm" variant="light">
                {status}
              </Badge>
            </Group>
            <Text size="sm" c="dimmed">
              <Text span fw={500}>Diagnosed:</Text> {diagnosedDate}
            </Text>
            <Text size="xs" c="dimmed">
              Managed by: {managedBy}
            </Text>
          </Stack>
        </Group>
      </Group>
    </Paper>
  )
}

function HealthConditionsPage() {
  return (
    <Box>
      <Title order={2} fw={700} mb="md">
        Health Conditions
      </Title>

      <Text size="sm" c="dimmed" mb="xl">
        View your documented health conditions. Contact your healthcare provider if you have questions about any condition listed.
      </Text>

      <Stack gap="md">
        {conditions.map((condition) => (
          <ConditionCard
            key={condition.id}
            name={condition.name}
            status={condition.status}
            diagnosedDate={condition.diagnosedDate}
            managedBy={condition.managedBy}
          />
        ))}
      </Stack>
    </Box>
  )
}

