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
  Stack,
  Badge,
} from '@mantine/core'
import {
  IconMessageCircle,
  IconMessages,
  IconChevronRight,
} from '@tabler/icons-react'

export const Route = createFileRoute('/messages/')({
  component: MessagesPage,
})

const messageCategories = [
  {
    icon: IconMessageCircle,
    title: 'Telehealth Messages',
    description: 'Messages from telehealth consultations',
    href: '/messages/telehealth',
    color: 'teal',
    count: 0,
  },
  {
    icon: IconMessages,
    title: 'Provider Messages',
    description: 'Direct messages with your healthcare providers',
    href: '/messages/provider',
    color: 'blue',
    count: 1,
  },
]

function MessagesPage() {
  return (
    <Box>
      <Title order={2} fw={700} mb="md">
        Messages
      </Title>

      <Text size="sm" c="dimmed" mb="xl">
        Communicate securely with your healthcare team.
      </Text>

      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
        {messageCategories.map((category) => (
          <UnstyledButton
            key={category.href}
            component={Link}
            to={category.href}
            style={{ width: '100%' }}
          >
            <Paper
              shadow="xs"
              p="xl"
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
                    borderColor: `var(--mantine-color-${category.color}-4)`,
                  },
                },
              }}
            >
              <Group justify="space-between" wrap="nowrap">
                <Group gap="lg" wrap="nowrap">
                  <ThemeIcon
                    size={56}
                    radius="md"
                    variant="light"
                    color={category.color}
                  >
                    <category.icon size={28} />
                  </ThemeIcon>
                  <Stack gap={4}>
                    <Group gap="sm">
                      <Text fw={600} size="lg">
                        {category.title}
                      </Text>
                      {category.count > 0 && (
                        <Badge color="red" size="sm" variant="filled">
                          {category.count} new
                        </Badge>
                      )}
                    </Group>
                    <Text size="sm" c="dimmed">
                      {category.description}
                    </Text>
                  </Stack>
                </Group>
                <IconChevronRight
                  size={20}
                  color="var(--mantine-color-gray-5)"
                />
              </Group>
            </Paper>
          </UnstyledButton>
        ))}
      </SimpleGrid>
    </Box>
  )
}

