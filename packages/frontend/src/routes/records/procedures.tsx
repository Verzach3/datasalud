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
  Timeline,
} from '@mantine/core'
import { IconStethoscope } from '@tabler/icons-react'

export const Route = createFileRoute('/records/procedures')({
  component: ProceduresPage,
})

// Mock data for procedures
const procedures = [
  {
    id: '1',
    name: 'Annual Physical Examination',
    date: 'February 10, 2024',
    provider: 'Dr. Martinez',
    location: 'DataSalud Medical Center',
    status: 'Completed',
  },
  {
    id: '2',
    name: 'Blood Draw - Lab Work',
    date: 'February 5, 2024',
    provider: 'Lab Technician',
    location: 'DataSalud Laboratory',
    status: 'Completed',
  },
  {
    id: '3',
    name: 'Colonoscopy',
    date: 'November 15, 2023',
    provider: 'Dr. Johnson',
    location: 'DataSalud Endoscopy Center',
    status: 'Completed',
  },
  {
    id: '4',
    name: 'Echocardiogram',
    date: 'August 22, 2023',
    provider: 'Dr. Wilson',
    location: 'DataSalud Cardiology',
    status: 'Completed',
  },
]

function ProceduresPage() {
  return (
    <Box>
      <Title order={2} fw={700} mb="md">
        Procedures
      </Title>

      <Text size="sm" c="dimmed" mb="xl">
        View your procedure history. This includes all medical procedures and examinations on record.
      </Text>

      <Timeline active={procedures.length - 1} bulletSize={40} lineWidth={2}>
        {procedures.map((procedure) => (
          <Timeline.Item
            key={procedure.id}
            bullet={
              <ThemeIcon size={40} radius="xl" variant="filled" color="blue">
                <IconStethoscope size={20} />
              </ThemeIcon>
            }
            title={
              <Group gap="sm">
                <Text fw={600}>{procedure.name}</Text>
                <Badge color="green" size="sm" variant="light">
                  {procedure.status}
                </Badge>
              </Group>
            }
          >
            <Paper shadow="xs" p="md" radius="md" withBorder mt="xs" mb="md">
              <Stack gap={4}>
                <Text size="sm" c="dimmed">
                  <Text span fw={500}>Date:</Text> {procedure.date}
                </Text>
                <Text size="sm" c="dimmed">
                  <Text span fw={500}>Provider:</Text> {procedure.provider}
                </Text>
                <Text size="sm" c="dimmed">
                  <Text span fw={500}>Location:</Text> {procedure.location}
                </Text>
              </Stack>
            </Paper>
          </Timeline.Item>
        ))}
      </Timeline>
    </Box>
  )
}
