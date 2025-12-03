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
  Button,
} from '@mantine/core'
import { IconPill, IconRefresh } from '@tabler/icons-react'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/records/medications')({
  component: MedicationsPage,
})

// Mock data for medications
const medications = [
  {
    id: '1',
    name: 'Metformin 500mg',
    dosage: 'Take 1 tablet twice daily with meals',
    prescriber: 'Dr. Martinez',
    status: 'Active',
    refillsRemaining: 2,
    lastFilled: '02/01/2024',
  },
  {
    id: '2',
    name: 'Lisinopril 10mg',
    dosage: 'Take 1 tablet once daily in the morning',
    prescriber: 'Dr. Martinez',
    status: 'Active',
    refillsRemaining: 3,
    lastFilled: '01/15/2024',
  },
  {
    id: '3',
    name: 'Atorvastatin 20mg',
    dosage: 'Take 1 tablet once daily at bedtime',
    prescriber: 'Dr. Johnson',
    status: 'Active',
    refillsRemaining: 1,
    lastFilled: '01/28/2024',
  },
]

interface MedicationCardProps {
  name: string
  dosage: string
  prescriber: string
  status: string
  refillsRemaining: number
  lastFilled: string
}

function MedicationCard({
  name,
  dosage,
  prescriber,
  status,
  refillsRemaining,
  lastFilled,
}: MedicationCardProps) {
  return (
    <Paper shadow="xs" p="md" radius="md" withBorder>
      <Group justify="space-between" wrap="nowrap" align="flex-start">
        <Group gap="md" wrap="nowrap" align="flex-start">
          <ThemeIcon size={44} radius="md" variant="light" color="grape">
            <IconPill size={24} />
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
              {dosage}
            </Text>
            <Group gap="lg">
              <Text size="xs" c="dimmed">
                <Text span fw={500}>Prescriber:</Text> {prescriber}
              </Text>
              <Text size="xs" c="dimmed">
                <Text span fw={500}>Last filled:</Text> {lastFilled}
              </Text>
            </Group>
            <Text size="xs" c={refillsRemaining <= 1 ? 'orange' : 'dimmed'}>
              {refillsRemaining} refill{refillsRemaining !== 1 ? 's' : ''} remaining
            </Text>
          </Stack>
        </Group>
        <Button
          variant="light"
          size="xs"
          leftSection={<IconRefresh size={14} />}
          component={Link}
          to="/records/prescriptions"
        >
          Refill
        </Button>
      </Group>
    </Paper>
  )
}

function MedicationsPage() {
  return (
    <Box>
      <Title order={2} fw={700} mb="md">
        Medications
      </Title>

      <Text size="sm" c="dimmed" mb="xl">
        View your current medications and request refills. Contact your pharmacy or healthcare provider with any questions.
      </Text>

      <Stack gap="md">
        {medications.map((medication) => (
          <MedicationCard
            key={medication.id}
            name={medication.name}
            dosage={medication.dosage}
            prescriber={medication.prescriber}
            status={medication.status}
            refillsRemaining={medication.refillsRemaining}
            lastFilled={medication.lastFilled}
          />
        ))}
      </Stack>
    </Box>
  )
}

