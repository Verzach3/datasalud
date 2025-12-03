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
  Checkbox,
} from '@mantine/core'
import { IconPrescription, IconShoppingCart } from '@tabler/icons-react'
import { useState } from 'react'

export const Route = createFileRoute('/records/prescriptions')({
  component: RenewPrescriptionsPage,
})

// Mock data for prescriptions available for renewal
const prescriptions = [
  {
    id: '1',
    name: 'Metformin 500mg',
    quantity: '60 tablets',
    refillsRemaining: 2,
    pharmacy: 'DataSalud Pharmacy - Main St',
    lastFilled: '02/01/2024',
  },
  {
    id: '2',
    name: 'Lisinopril 10mg',
    quantity: '30 tablets',
    refillsRemaining: 3,
    pharmacy: 'DataSalud Pharmacy - Main St',
    lastFilled: '01/15/2024',
  },
  {
    id: '3',
    name: 'Atorvastatin 20mg',
    quantity: '30 tablets',
    refillsRemaining: 1,
    pharmacy: 'DataSalud Pharmacy - Oak Ave',
    lastFilled: '01/28/2024',
  },
]

interface PrescriptionCardProps {
  id: string
  name: string
  quantity: string
  refillsRemaining: number
  pharmacy: string
  lastFilled: string
  selected: boolean
  onSelect: (id: string) => void
}

function PrescriptionCard({
  id,
  name,
  quantity,
  refillsRemaining,
  pharmacy,
  lastFilled,
  selected,
  onSelect,
}: PrescriptionCardProps) {
  return (
    <Paper
      shadow="xs"
      p="md"
      radius="md"
      withBorder
      style={{
        borderColor: selected ? 'var(--mantine-color-blue-5)' : undefined,
        backgroundColor: selected ? 'var(--mantine-color-blue-0)' : undefined,
      }}
    >
      <Group justify="space-between" wrap="nowrap" align="flex-start">
        <Group gap="md" wrap="nowrap" align="flex-start">
          <Checkbox
            checked={selected}
            onChange={() => onSelect(id)}
            size="md"
            mt={4}
          />
          <ThemeIcon size={44} radius="md" variant="light" color="green">
            <IconPrescription size={24} />
          </ThemeIcon>
          <Stack gap={4}>
            <Text fw={600} size="md">
              {name}
            </Text>
            <Text size="sm" c="dimmed">
              Quantity: {quantity}
            </Text>
            <Text size="sm" c="dimmed">
              Pharmacy: {pharmacy}
            </Text>
            <Group gap="lg">
              <Text size="xs" c="dimmed">
                Last filled: {lastFilled}
              </Text>
              <Badge
                color={refillsRemaining <= 1 ? 'orange' : 'green'}
                size="sm"
                variant="light"
              >
                {refillsRemaining} refill{refillsRemaining !== 1 ? 's' : ''} left
              </Badge>
            </Group>
          </Stack>
        </Group>
      </Group>
    </Paper>
  )
}

function RenewPrescriptionsPage() {
  const [selectedPrescriptions, setSelectedPrescriptions] = useState<string[]>([])

  const toggleSelection = (id: string) => {
    setSelectedPrescriptions((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    )
  }

  const selectAll = () => {
    if (selectedPrescriptions.length === prescriptions.length) {
      setSelectedPrescriptions([])
    } else {
      setSelectedPrescriptions(prescriptions.map((p) => p.id))
    }
  }

  return (
    <Box>
      <Title order={2} fw={700} mb="md">
        Renew My Prescription
      </Title>

      <Text size="sm" c="dimmed" mb="xl">
        Select the prescriptions you would like to renew. Your pharmacy will be notified and prepare your medications.
      </Text>

      <Paper shadow="xs" p="md" radius="md" withBorder mb="lg">
        <Group justify="space-between">
          <Group gap="md">
            <Checkbox
              checked={selectedPrescriptions.length === prescriptions.length}
              indeterminate={
                selectedPrescriptions.length > 0 &&
                selectedPrescriptions.length < prescriptions.length
              }
              onChange={selectAll}
              label="Select All"
            />
            <Text size="sm" c="dimmed">
              {selectedPrescriptions.length} selected
            </Text>
          </Group>
          <Button
            leftSection={<IconShoppingCart size={18} />}
            disabled={selectedPrescriptions.length === 0}
          >
            Request Refill ({selectedPrescriptions.length})
          </Button>
        </Group>
      </Paper>

      <Stack gap="md">
        {prescriptions.map((prescription) => (
          <PrescriptionCard
            key={prescription.id}
            id={prescription.id}
            name={prescription.name}
            quantity={prescription.quantity}
            refillsRemaining={prescription.refillsRemaining}
            pharmacy={prescription.pharmacy}
            lastFilled={prescription.lastFilled}
            selected={selectedPrescriptions.includes(prescription.id)}
            onSelect={toggleSelection}
          />
        ))}
      </Stack>
    </Box>
  )
}

