import { createFileRoute, useNavigate, useSearch } from '@tanstack/react-router'
import {
  Title,
  Box,
  Paper,
  Text,
  Group,
  Stack,
  Button,
  Stepper,
  Card,
  Avatar,
  Badge,
  SimpleGrid,
  Select,
  Textarea,
  Radio,
  Alert,
  ThemeIcon,
} from '@mantine/core'
import {
  IconCalendar,
  IconUser,
  IconMapPin,
  IconCheck,
  IconInfoCircle,
  IconChevronLeft,
  IconStar,
} from '@tabler/icons-react'
import { useState } from 'react'
import { notifications } from '@mantine/notifications'
import { DatePicker } from '@mantine/dates'

export const Route = createFileRoute('/appointments/book')({
  component: BookAppointmentPage,
  validateSearch: (search: Record<string, unknown>) => {
    return {
      specialty: (search.specialty as string) || 'Primary Care',
    }
  },
})

// Mock providers
const providers = [
  {
    id: '1',
    name: 'Dr. Maria Martinez',
    specialty: 'Primary Care',
    image: null,
    rating: 4.9,
    reviews: 128,
    nextAvailable: 'Tomorrow',
    location: 'DataSalud Medical Center',
  },
  {
    id: '2',
    name: 'Dr. John Thompson',
    specialty: 'Primary Care',
    image: null,
    rating: 4.8,
    reviews: 95,
    nextAvailable: 'In 2 days',
    location: 'DataSalud Primary Care - Downtown',
  },
  {
    id: '3',
    name: 'Dr. Sarah Wilson',
    specialty: 'Primary Care',
    image: null,
    rating: 4.7,
    reviews: 72,
    nextAvailable: 'Today',
    location: 'DataSalud Primary Care - Brickell',
  },
]

// Mock time slots
const timeSlots = [
  '9:00 AM',
  '9:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '4:00 PM',
  '4:30 PM',
]

const visitReasons = [
  'Annual Physical',
  'Follow-up Visit',
  'New Symptom/Concern',
  'Prescription Refill',
  'Lab Results Review',
  'Other',
]

function BookAppointmentPage() {
  const navigate = useNavigate()
  const { specialty } = useSearch({ from: '/appointments/book' })
  const [active, setActive] = useState(0)
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [visitType, setVisitType] = useState<string>('in-person')
  const [visitReason, setVisitReason] = useState<string | null>(null)
  const [notes, setNotes] = useState('')

  const handleNext = () => {
    if (active < 3) {
      setActive((current) => current + 1)
    }
  }

  const handleBack = () => {
    setActive((current) => current - 1)
  }

  const handleConfirm = () => {
    notifications.show({
      title: 'Appointment Confirmed!',
      message: 'Your appointment has been scheduled. You will receive a confirmation email shortly.',
      color: 'green',
      icon: <IconCheck size={18} />,
    })
    navigate({ to: '/appointments' })
  }

  const selectedProviderData = providers.find((p) => p.id === selectedProvider)

  return (
    <Box>
      <Group mb="lg">
        <Button
          variant="subtle"
          leftSection={<IconChevronLeft size={16} />}
          onClick={() => navigate({ to: '/appointments/schedule' })}
        >
          Back
        </Button>
        <Title order={2} fw={700}>
          Book Appointment - {specialty}
        </Title>
      </Group>

      <Stepper active={active} onStepClick={setActive} mb="xl">
        <Stepper.Step
          label="Select Provider"
          description="Choose your doctor"
          icon={<IconUser size={18} />}
        />
        <Stepper.Step
          label="Date & Time"
          description="Pick a slot"
          icon={<IconCalendar size={18} />}
        />
        <Stepper.Step
          label="Visit Details"
          description="Reason for visit"
          icon={<IconInfoCircle size={18} />}
        />
        <Stepper.Step
          label="Confirm"
          description="Review & book"
          icon={<IconCheck size={18} />}
        />
      </Stepper>

      {/* Step 1: Select Provider */}
      {active === 0 && (
        <Stack gap="md">
          <Text c="dimmed">Select a provider for your {specialty} appointment</Text>
          {providers.map((provider) => (
            <Card
              key={provider.id}
              shadow="xs"
              padding="lg"
              radius="md"
              withBorder
              style={{
                cursor: 'pointer',
                borderColor:
                  selectedProvider === provider.id
                    ? 'var(--mantine-color-blue-5)'
                    : undefined,
                backgroundColor:
                  selectedProvider === provider.id
                    ? 'var(--mantine-color-blue-0)'
                    : undefined,
              }}
              onClick={() => setSelectedProvider(provider.id)}
            >
              <Group justify="space-between" wrap="nowrap">
                <Group gap="md" wrap="nowrap">
                  <Avatar size={60} radius="xl" color="blue">
                    {provider.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </Avatar>
                  <Stack gap={4}>
                    <Text fw={600}>{provider.name}</Text>
                    <Text size="sm" c="dimmed">
                      {provider.specialty}
                    </Text>
                    <Group gap="xs">
                      <IconStar
                        size={14}
                        fill="var(--mantine-color-yellow-5)"
                        color="var(--mantine-color-yellow-5)"
                      />
                      <Text size="sm">
                        {provider.rating} ({provider.reviews} reviews)
                      </Text>
                    </Group>
                    <Group gap="xs">
                      <IconMapPin size={14} color="var(--mantine-color-gray-6)" />
                      <Text size="sm" c="dimmed">
                        {provider.location}
                      </Text>
                    </Group>
                  </Stack>
                </Group>
                <Stack align="flex-end" gap={4}>
                  <Badge color="green" variant="light">
                    Next: {provider.nextAvailable}
                  </Badge>
                  {selectedProvider === provider.id && (
                    <ThemeIcon color="blue" variant="filled" radius="xl">
                      <IconCheck size={14} />
                    </ThemeIcon>
                  )}
                </Stack>
              </Group>
            </Card>
          ))}
          <Group justify="flex-end" mt="md">
            <Button onClick={handleNext} disabled={!selectedProvider}>
              Continue
            </Button>
          </Group>
        </Stack>
      )}

      {/* Step 2: Date & Time */}
      {active === 1 && (
        <Stack gap="lg">
          <Group align="flex-start" gap="xl">
            <Paper shadow="xs" p="md" radius="md" withBorder>
              <Text fw={500} mb="sm">
                Select Date
              </Text>
              <DatePicker
                value={selectedDate}
                onChange={(value) => {
                  if (typeof value === 'string') {
                    setSelectedDate(value ? new Date(value) : null)
                  } else {
                    setSelectedDate(value)
                  }
                }}
                minDate={new Date()}
              />
            </Paper>

            <Stack style={{ flex: 1 }}>
              <Text fw={500}>Select Time</Text>
              {selectedDate ? (
                <SimpleGrid cols={{ base: 3, sm: 4 }} spacing="sm">
                  {timeSlots.map((time) => (
                    <Button
                      key={time}
                      variant={selectedTime === time ? 'filled' : 'outline'}
                      onClick={() => setSelectedTime(time)}
                      size="sm"
                    >
                      {time}
                    </Button>
                  ))}
                </SimpleGrid>
              ) : (
                <Alert icon={<IconInfoCircle size={16} />} color="blue" variant="light">
                  Please select a date first to see available times
                </Alert>
              )}
            </Stack>
          </Group>

          <Group justify="space-between" mt="md">
            <Button variant="default" onClick={handleBack}>
              Back
            </Button>
            <Button onClick={handleNext} disabled={!selectedDate || !selectedTime}>
              Continue
            </Button>
          </Group>
        </Stack>
      )}

      {/* Step 3: Visit Details */}
      {active === 2 && (
        <Stack gap="lg">
          <Paper shadow="xs" p="lg" radius="md" withBorder>
            <Text fw={500} mb="md">
              Visit Type
            </Text>
            <Radio.Group value={visitType} onChange={setVisitType}>
              <Group>
                <Radio value="in-person" label="In-Person Visit" />
                <Radio value="video" label="Video Visit" />
              </Group>
            </Radio.Group>
          </Paper>

          <Paper shadow="xs" p="lg" radius="md" withBorder>
            <Select
              label="Reason for Visit"
              placeholder="Select a reason"
              data={visitReasons}
              value={visitReason}
              onChange={setVisitReason}
              mb="md"
            />
            <Textarea
              label="Additional Notes (Optional)"
              placeholder="Any additional information you'd like to share with your provider..."
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </Paper>

          <Group justify="space-between" mt="md">
            <Button variant="default" onClick={handleBack}>
              Back
            </Button>
            <Button onClick={handleNext} disabled={!visitReason}>
              Continue
            </Button>
          </Group>
        </Stack>
      )}

      {/* Step 4: Confirm */}
      {active === 3 && (
        <Stack gap="lg">
          <Alert icon={<IconCheck size={18} />} color="green" variant="light">
            Please review your appointment details before confirming
          </Alert>

          <Paper shadow="xs" p="lg" radius="md" withBorder>
            <Title order={4} mb="md">
              Appointment Summary
            </Title>
            <Stack gap="md">
              <Group justify="space-between">
                <Text c="dimmed">Provider</Text>
                <Text fw={500}>{selectedProviderData?.name}</Text>
              </Group>
              <Group justify="space-between">
                <Text c="dimmed">Specialty</Text>
                <Text fw={500}>{specialty}</Text>
              </Group>
              <Group justify="space-between">
                <Text c="dimmed">Date</Text>
                <Text fw={500}>
                  {selectedDate?.toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </Text>
              </Group>
              <Group justify="space-between">
                <Text c="dimmed">Time</Text>
                <Text fw={500}>{selectedTime}</Text>
              </Group>
              <Group justify="space-between">
                <Text c="dimmed">Visit Type</Text>
                <Badge variant="light">
                  {visitType === 'in-person' ? 'In-Person' : 'Video Visit'}
                </Badge>
              </Group>
              <Group justify="space-between">
                <Text c="dimmed">Location</Text>
                <Text fw={500}>{selectedProviderData?.location}</Text>
              </Group>
              <Group justify="space-between">
                <Text c="dimmed">Reason</Text>
                <Text fw={500}>{visitReason}</Text>
              </Group>
              {notes && (
                <Box>
                  <Text c="dimmed" mb="xs">
                    Notes
                  </Text>
                  <Text size="sm">{notes}</Text>
                </Box>
              )}
            </Stack>
          </Paper>

          <Group justify="space-between" mt="md">
            <Button variant="default" onClick={handleBack}>
              Back
            </Button>
            <Button
              onClick={handleConfirm}
              leftSection={<IconCheck size={16} />}
              color="green"
            >
              Confirm Appointment
            </Button>
          </Group>
        </Stack>
      )}
    </Box>
  )
}

