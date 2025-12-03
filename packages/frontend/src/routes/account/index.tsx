import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Title,
  Box,
  SimpleGrid,
  Paper,
  Group,
  Text,
  ThemeIcon,
  UnstyledButton,
  Avatar,
  Stack,
} from '@mantine/core'
import {
  IconUserCircle,
  IconHeart,
  IconId,
  IconSettings,
  IconShare,
  IconLink,
  IconChevronRight,
} from '@tabler/icons-react'
import { useAuth } from '../../contexts/AuthContext'

export const Route = createFileRoute('/account/')({
  component: AccountPage,
})

const accountSections = [
  {
    icon: IconUserCircle,
    title: 'My Information',
    description: 'View and update your personal details',
    href: '/account/information',
    color: 'blue',
  },
  {
    icon: IconHeart,
    title: 'Care Preferences',
    description: 'Set your healthcare preferences',
    href: '/account/preferences',
    color: 'pink',
  },
  {
    icon: IconId,
    title: 'Health Insurance Cards',
    description: 'View and manage your insurance information',
    href: '/account/insurance',
    color: 'teal',
  },
  {
    icon: IconSettings,
    title: 'Settings',
    description: 'Manage notifications and account settings',
    href: '/account/settings',
    color: 'gray',
  },
  {
    icon: IconShare,
    title: 'Health Records Sharing',
    description: 'Manage who can access your records',
    href: '/records/sharing',
    color: 'green',
  },
  {
    icon: IconLink,
    title: 'Linked Digital Accounts',
    description: 'Connect external health apps',
    href: '/account/linked-accounts',
    color: 'violet',
  },
]

function AccountPage() {
  const { user } = useAuth()

  return (
    <Box>
      {/* Profile Header */}
      <Paper shadow="xs" p="xl" radius="md" withBorder mb="xl">
        <Group>
          <Avatar size={80} radius="xl" color="cyan" variant="filled">
            {user?.firstName?.[0]}
            {user?.lastName?.[0]}
          </Avatar>
          <Stack gap={4}>
            <Title order={3}>
              {user?.firstName} {user?.lastName}
            </Title>
            <Text size="sm" c="dimmed">
              Patient ID: {user?.patientId}
            </Text>
            <Text size="sm" c="dimmed">
              {user?.email}
            </Text>
          </Stack>
        </Group>
      </Paper>

      <Title order={4} mb="md">
        Account Settings
      </Title>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
        {accountSections.map((section) => (
          <UnstyledButton
            key={section.href}
            component={Link}
            to={section.href}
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
                height: '100%',
              }}
              styles={{
                root: {
                  '&:hover': {
                    boxShadow: 'var(--mantine-shadow-md)',
                    borderColor: `var(--mantine-color-${section.color}-4)`,
                  },
                },
              }}
            >
              <Group justify="space-between" wrap="nowrap" align="flex-start">
                <Group gap="md" wrap="nowrap" align="flex-start">
                  <ThemeIcon
                    size={48}
                    radius="md"
                    variant="light"
                    color={section.color}
                  >
                    <section.icon size={24} />
                  </ThemeIcon>
                  <Stack gap={4}>
                    <Text fw={600} size="md">
                      {section.title}
                    </Text>
                    <Text size="xs" c="dimmed">
                      {section.description}
                    </Text>
                  </Stack>
                </Group>
                <IconChevronRight
                  size={18}
                  color="var(--mantine-color-gray-5)"
                  style={{ flexShrink: 0 }}
                />
              </Group>
            </Paper>
          </UnstyledButton>
        ))}
      </SimpleGrid>
    </Box>
  )
}

