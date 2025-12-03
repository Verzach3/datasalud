import { createFileRoute } from '@tanstack/react-router'
import {
  Title,
  Box,
  Paper,
  Text,
  Group,
  ThemeIcon,
  Badge,
  Table,
} from '@mantine/core'
import { IconVaccine } from '@tabler/icons-react'

export const Route = createFileRoute('/records/immunizations')({
  component: ImmunizationsPage,
})

// Mock data for immunizations
const immunizations = [
  {
    id: '1',
    name: 'COVID-19 Vaccine (Pfizer)',
    date: '03/15/2024',
    doseNumber: '4th Dose (Booster)',
    provider: 'DataSalud Pharmacy',
  },
  {
    id: '2',
    name: 'Influenza Vaccine',
    date: '10/20/2023',
    doseNumber: 'Annual',
    provider: 'Dr. Martinez',
  },
  {
    id: '3',
    name: 'Tdap (Tetanus, Diphtheria, Pertussis)',
    date: '06/12/2020',
    doseNumber: 'Booster',
    provider: 'Urgent Care Center',
  },
  {
    id: '4',
    name: 'Hepatitis B',
    date: '01/05/2015',
    doseNumber: '3rd Dose (Complete)',
    provider: 'Dr. Wilson',
  },
]

function ImmunizationsPage() {
  return (
    <Box>
      <Title order={2} fw={700} mb="md">
        Immunizations
      </Title>

      <Text size="sm" c="dimmed" mb="xl">
        View your vaccination history. Keep your immunizations up to date for optimal health protection.
      </Text>

      <Paper shadow="xs" radius="md" withBorder>
        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Vaccine</Table.Th>
              <Table.Th>Date</Table.Th>
              <Table.Th>Dose</Table.Th>
              <Table.Th>Provider</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {immunizations.map((item) => (
              <Table.Tr key={item.id}>
                <Table.Td>
                  <Group gap="sm">
                    <ThemeIcon size={32} radius="md" variant="light" color="teal">
                      <IconVaccine size={18} />
                    </ThemeIcon>
                    <Text fw={500} size="sm">{item.name}</Text>
                  </Group>
                </Table.Td>
                <Table.Td>{item.date}</Table.Td>
                <Table.Td>
                  <Badge variant="light" color="blue" size="sm">
                    {item.doseNumber}
                  </Badge>
                </Table.Td>
                <Table.Td>
                  <Text size="sm" c="dimmed">{item.provider}</Text>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>
    </Box>
  )
}

