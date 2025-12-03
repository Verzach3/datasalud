import { createFileRoute } from '@tanstack/react-router'
import {
  Title,
  Box,
  Paper,
  Text,
  Group,
  ThemeIcon,
  Stack,
  SimpleGrid,
  Progress,
} from '@mantine/core'
import {
  IconHeartbeat,
  IconTemperature,
  IconScale,
  IconRuler,
  IconDroplet,
} from '@tabler/icons-react'

export const Route = createFileRoute('/records/vitals')({
  component: ClinicalVitalsPage,
})

// Mock data for vitals
const latestVitals = {
  date: 'February 10, 2024',
  bloodPressure: { systolic: 128, diastolic: 82, status: 'Elevated' },
  heartRate: { value: 72, status: 'Normal' },
  temperature: { value: 98.6, unit: '°F', status: 'Normal' },
  weight: { value: 175, unit: 'lbs', status: 'Normal' },
  height: { value: "5'10\"", status: 'Normal' },
  oxygenSaturation: { value: 98, unit: '%', status: 'Normal' },
}

interface VitalCardProps {
  icon: React.ReactNode
  label: string
  value: string
  status: string
  statusColor: string
  progress?: number
}

function VitalCard({ icon, label, value, status, statusColor, progress }: VitalCardProps) {
  return (
    <Paper shadow="xs" p="lg" radius="md" withBorder>
      <Stack gap="md">
        <Group justify="space-between">
          <Group gap="sm">
            <ThemeIcon size={40} radius="md" variant="light" color="blue">
              {icon}
            </ThemeIcon>
            <Text size="sm" c="dimmed" fw={500}>
              {label}
            </Text>
          </Group>
        </Group>
        <Text size="xl" fw={700}>
          {value}
        </Text>
        {progress !== undefined && (
          <Progress value={progress} color={statusColor} size="sm" radius="xl" />
        )}
        <Text size="xs" c={statusColor} fw={500}>
          {status}
        </Text>
      </Stack>
    </Paper>
  )
}

function ClinicalVitalsPage() {
  return (
    <Box>
      <Title order={2} fw={700} mb="md">
        Clinical Vitals
      </Title>

      <Text size="sm" c="dimmed" mb="xs">
        Your most recent vitals recorded on{' '}
        <Text span fw={600} c="dark">
          {latestVitals.date}
        </Text>
      </Text>

      <Text size="xs" c="dimmed" mb="xl">
        These measurements were taken during your last visit. Contact your provider if you have any concerns.
      </Text>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
        <VitalCard
          icon={<IconHeartbeat size={22} />}
          label="Blood Pressure"
          value={`${latestVitals.bloodPressure.systolic}/${latestVitals.bloodPressure.diastolic} mmHg`}
          status={latestVitals.bloodPressure.status}
          statusColor={latestVitals.bloodPressure.status === 'Normal' ? 'green' : 'orange'}
          progress={65}
        />
        <VitalCard
          icon={<IconHeartbeat size={22} />}
          label="Heart Rate"
          value={`${latestVitals.heartRate.value} bpm`}
          status={latestVitals.heartRate.status}
          statusColor="green"
          progress={50}
        />
        <VitalCard
          icon={<IconTemperature size={22} />}
          label="Temperature"
          value={`${latestVitals.temperature.value}${latestVitals.temperature.unit}`}
          status={latestVitals.temperature.status}
          statusColor="green"
        />
        <VitalCard
          icon={<IconScale size={22} />}
          label="Weight"
          value={`${latestVitals.weight.value} ${latestVitals.weight.unit}`}
          status={latestVitals.weight.status}
          statusColor="green"
        />
        <VitalCard
          icon={<IconRuler size={22} />}
          label="Height"
          value={latestVitals.height.value}
          status={latestVitals.height.status}
          statusColor="green"
        />
        <VitalCard
          icon={<IconDroplet size={22} />}
          label="Oxygen Saturation"
          value={`${latestVitals.oxygenSaturation.value}${latestVitals.oxygenSaturation.unit}`}
          status={latestVitals.oxygenSaturation.status}
          statusColor="green"
          progress={98}
        />
      </SimpleGrid>
    </Box>
  )
}

