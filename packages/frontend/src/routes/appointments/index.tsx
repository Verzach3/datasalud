import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Title,
  Text,
  Tabs,
  Box,
  Stack,
  Center,
  Button,
  Paper,
} from '@mantine/core'
import { IconCalendarPlus } from '@tabler/icons-react'

export const Route = createFileRoute('/appointments/')({
  component: AppointmentsPage,
})

function EmptyAppointments() {
  return (
    <Center py={80}>
      <Stack align="center" gap="lg">
        {/* Decorative Icon */}
        <Box
          style={{
            position: 'relative',
            width: 180,
            height: 180,
          }}
        >
          {/* Green blob background */}
          <Box
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 130,
              height: 130,
              backgroundColor: 'var(--mantine-color-green-6)',
              borderRadius: '50%',
            }}
          />
          {/* Light green accent top right */}
          <Box
            style={{
              position: 'absolute',
              top: 15,
              right: 15,
              width: 50,
              height: 50,
              backgroundColor: 'var(--mantine-color-green-2)',
              borderRadius: '50%',
              opacity: 0.8,
            }}
          />
          {/* Clipboard icon container */}
          <Center
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -45%)',
            }}
          >
            <Box
              style={{
                width: 80,
                height: 100,
                backgroundColor: 'var(--mantine-color-gray-1)',
                borderRadius: 8,
                border: '3px solid var(--mantine-color-blue-5)',
                position: 'relative',
              }}
            >
              {/* Clipboard clip */}
              <Box
                style={{
                  position: 'absolute',
                  top: -12,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 30,
                  height: 20,
                  backgroundColor: 'var(--mantine-color-blue-5)',
                  borderRadius: 4,
                }}
              />
              {/* Circle on clip */}
              <Box
                style={{
                  position: 'absolute',
                  top: -8,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 12,
                  height: 12,
                  backgroundColor: 'var(--mantine-color-blue-6)',
                  borderRadius: '50%',
                }}
              />
            </Box>
          </Center>
          {/* Small circle accent */}
          <Box
            style={{
              position: 'absolute',
              top: 30,
              right: 30,
              width: 16,
              height: 16,
              backgroundColor: 'var(--mantine-color-blue-5)',
              borderRadius: '50%',
            }}
          />
        </Box>

        <Title order={2} fw={700}>
          No Appointments Set
        </Title>

        <Text size="sm" c="dimmed" ta="center" maw={300}>
          To schedule an appointment with a provider, simply click the button
          below.
        </Text>

        <Button
          component={Link}
          to="/appointments/schedule"
          size="md"
          radius="md"
          leftSection={<IconCalendarPlus size={18} />}
        >
          Schedule Appointment
        </Button>
      </Stack>
    </Center>
  )
}

function AppointmentsPage() {
  return (
    <Box>
      <Title order={2} fw={700} mb="lg">
        My Appointments
      </Title>

      <Paper radius="md" style={{ backgroundColor: 'var(--mantine-color-gray-1)' }}>
        <Tabs defaultValue="upcoming" variant="unstyled">
          <Tabs.List style={{ borderBottom: '1px solid var(--mantine-color-gray-3)' }}>
            <Tabs.Tab
              value="upcoming"
              px="lg"
              py="md"
              styles={{
                tab: {
                  fontWeight: 500,
                  borderBottom: '3px solid transparent',
                  '&[dataActive]': {
                    borderBottomColor: 'var(--mantine-color-green-6)',
                    color: 'var(--mantine-color-green-7)',
                  },
                },
              }}
            >
              Upcoming Appointment(s)
            </Tabs.Tab>
            <Tabs.Tab
              value="history"
              px="lg"
              py="md"
              styles={{
                tab: {
                  fontWeight: 500,
                  borderBottom: '3px solid transparent',
                  '&[dataActive]': {
                    borderBottomColor: 'var(--mantine-color-green-6)',
                    color: 'var(--mantine-color-green-7)',
                  },
                },
              }}
            >
              Visit History
            </Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="upcoming">
            <EmptyAppointments />
          </Tabs.Panel>

          <Tabs.Panel value="history">
            <EmptyAppointments />
          </Tabs.Panel>
        </Tabs>
      </Paper>
    </Box>
  )
}

