import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Title,
  Text,
  Box,
  Stack,
  SimpleGrid,
  Paper,
  Group,
  ThemeIcon,
  UnstyledButton,
} from '@mantine/core'
import {
  IconStethoscope,
  IconFileAnalytics,
  IconBrain,
  IconHeartbeat,
  IconDroplet,
  IconWoman,
  IconMoodHeart,
  IconBone,
  IconMoodSick,
  IconMoon,
  IconChevronRight,
} from '@tabler/icons-react'

export const Route = createFileRoute('/appointments/schedule')({
  component: ScheduleAppointmentPage,
})

interface SpecialtyCardProps {
  icon: React.ReactNode
  title: string
}

function SpecialtyCard({ icon, title }: SpecialtyCardProps) {
  return (
    <UnstyledButton
      component={Link}
      to="/appointments/book"
      search={{ specialty: title } as any}
      style={{ width: '100%' }}
    >
      <Paper
        shadow="xs"
        p="lg"
        radius="md"
        withBorder
        style={{
          cursor: 'pointer',
          transition: 'all 0.2s ease',
        }}
        styles={{
          root: {
            '&:hover': {
              boxShadow: 'var(--mantine-shadow-md)',
              borderColor: 'var(--mantine-color-blue-4)',
            },
          },
        }}
      >
        <Group justify="space-between" wrap="nowrap">
          <Group gap="md" wrap="nowrap">
            <ThemeIcon
              size={48}
              radius="md"
              variant="light"
              color="blue"
            >
              {icon}
            </ThemeIcon>
            <Text fw={500} size="md">
              {title}
            </Text>
          </Group>
          <IconChevronRight size={20} color="var(--mantine-color-gray-5)" />
        </Group>
      </Paper>
    </UnstyledButton>
  )
}

const primaryOptions = [
  {
    icon: <IconStethoscope size={24} />,
    title: 'Primary Care',
  },
  {
    icon: <IconFileAnalytics size={24} />,
    title: 'Diagnostic Appointment',
  },
]

const specialists = [
  {
    icon: <IconBrain size={24} />,
    title: 'Brain and Spine (MNI)',
  },
  {
    icon: <IconHeartbeat size={24} />,
    title: 'Cardiology',
  },
  {
    icon: <IconDroplet size={24} />,
    title: 'Endocrinology',
  },
  {
    icon: <IconWoman size={24} />,
    title: 'Mammography Screenings',
  },
  {
    icon: <IconMoodHeart size={24} />,
    title: 'Mental Health Counseling',
  },
  {
    icon: <IconBone size={24} />,
    title: 'Orthopedics',
  },
  {
    icon: <IconMoodSick size={24} />,
    title: 'Psychiatry',
  },
  {
    icon: <IconMoon size={24} />,
    title: 'Sleep Medicine',
  },
]

function ScheduleAppointmentPage() {
  return (
    <Box>
      <Title order={2} fw={700} mb="xs">
        Schedule Appointment
      </Title>
      <Text size="sm" c="dimmed" mb="xl">
        Select the type of appointment you'd like to schedule
      </Text>

      <Stack gap="xl">
        {/* Primary Options */}
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
          {primaryOptions.map((option) => (
            <SpecialtyCard
              key={option.title}
              icon={option.icon}
              title={option.title}
            />
          ))}
        </SimpleGrid>

        {/* Specialist Section */}
        <Box>
          <Title order={4} fw={600} mb="md">
            Specialist
          </Title>

          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
            {specialists.map((specialist) => (
              <SpecialtyCard
                key={specialist.title}
                icon={specialist.icon}
                title={specialist.title}
              />
            ))}
          </SimpleGrid>
        </Box>
      </Stack>
    </Box>
  )
}
