import { createFileRoute } from '@tanstack/react-router'
import {
  Title,
  Box,
  Tabs,
  Group,
  Button,
  Menu,
  Paper,
  Text,
  Avatar,
  Stack,
  Badge,
  ActionIcon,
} from '@mantine/core'
import {
  IconChevronDown,
  IconPlus,
  IconDots,
  IconTrash,
  IconArchive,
} from '@tabler/icons-react'
import { EmptyState, EnvelopeIcon } from '../../components/EmptyState'

export const Route = createFileRoute('/messages/provider')({
  component: ProviderMessagesPage,
})

// Mock data for messages
const messages = [
  {
    id: '1',
    from: 'Dr. Martinez',
    subject: 'Follow-up on your recent visit',
    preview: 'Thank you for coming in for your appointment. I wanted to follow up regarding your...',
    date: 'Feb 8, 2024',
    unread: true,
  },
  {
    id: '2',
    from: 'DataSalud Lab',
    subject: 'Your lab results are ready',
    preview: 'Your recent lab work has been processed. You can view your results in the...',
    date: 'Feb 5, 2024',
    unread: false,
  },
  {
    id: '3',
    from: 'Dr. Johnson',
    subject: 'Appointment reminder',
    preview: 'This is a reminder for your upcoming appointment scheduled for...',
    date: 'Jan 28, 2024',
    unread: false,
  },
]

interface MessageCardProps {
  from: string
  subject: string
  preview: string
  date: string
  unread: boolean
}

function MessageCard({ from, subject, preview, date, unread }: MessageCardProps) {
  return (
    <Paper
      shadow="xs"
      p="md"
      radius="md"
      withBorder
      style={{
        cursor: 'pointer',
        backgroundColor: unread ? 'var(--mantine-color-blue-0)' : undefined,
        borderLeftWidth: unread ? 4 : 1,
        borderLeftColor: unread ? 'var(--mantine-color-blue-5)' : undefined,
      }}
    >
      <Group justify="space-between" wrap="nowrap">
        <Group gap="md" wrap="nowrap" style={{ flex: 1, minWidth: 0 }}>
          <Avatar color="blue" radius="xl" size="md">
            {from.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </Avatar>
          <Stack gap={2} style={{ flex: 1, minWidth: 0 }}>
            <Group gap="sm" justify="space-between">
              <Group gap="sm">
                <Text fw={unread ? 700 : 500} size="sm">
                  {from}
                </Text>
                {unread && (
                  <Badge size="xs" color="blue" variant="filled">
                    New
                  </Badge>
                )}
              </Group>
              <Text size="xs" c="dimmed">
                {date}
              </Text>
            </Group>
            <Text fw={unread ? 600 : 400} size="sm" truncate>
              {subject}
            </Text>
            <Text size="xs" c="dimmed" truncate>
              {preview}
            </Text>
          </Stack>
        </Group>
        <Menu shadow="md" width={150} position="bottom-end">
          <Menu.Target>
            <ActionIcon variant="subtle" color="gray" onClick={(e) => e.stopPropagation()}>
              <IconDots size={18} />
            </ActionIcon>
          </Menu.Target>
          <Menu.Dropdown>
            <Menu.Item leftSection={<IconArchive size={14} />}>
              Archive
            </Menu.Item>
            <Menu.Item leftSection={<IconTrash size={14} />} color="red">
              Delete
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Group>
    </Paper>
  )
}

function ProviderMessagesPage() {
  const hasMessages = messages.length > 0

  return (
    <Box>
      <Group justify="space-between" mb="lg">
        <Title order={2} fw={700}>
          Provider Messages
        </Title>
        <Button leftSection={<IconPlus size={18} />}>
          New Message
        </Button>
      </Group>

      <Tabs defaultValue="inbox" variant="unstyled" mb="lg">
        <Tabs.List style={{ borderBottom: '3px solid var(--mantine-color-gray-2)' }}>
          <Tabs.Tab
            value="inbox"
            px="lg"
            py="md"
            styles={{
              tab: {
                fontWeight: 500,
                borderBottom: '3px solid transparent',
                marginBottom: -3,
                '&[dataActive]': {
                  borderBottomColor: 'var(--mantine-color-green-6)',
                  color: 'var(--mantine-color-green-7)',
                },
              },
            }}
          >
            Inbox ({messages.filter(m => m.unread).length})
          </Tabs.Tab>
          <Tabs.Tab
            value="sent"
            px="lg"
            py="md"
            styles={{
              tab: {
                fontWeight: 500,
                borderBottom: '3px solid transparent',
                marginBottom: -3,
                '&[dataActive]': {
                  borderBottomColor: 'var(--mantine-color-green-6)',
                  color: 'var(--mantine-color-green-7)',
                },
              },
            }}
          >
            Sent
          </Tabs.Tab>
          <Tabs.Tab
            value="archived"
            px="lg"
            py="md"
            styles={{
              tab: {
                fontWeight: 500,
                borderBottom: '3px solid transparent',
                marginBottom: -3,
                '&[dataActive]': {
                  borderBottomColor: 'var(--mantine-color-green-6)',
                  color: 'var(--mantine-color-green-7)',
                },
              },
            }}
          >
            Archived
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="inbox" pt="md">
          <Group gap="md" mb="lg">
            <Menu shadow="md" width={150}>
              <Menu.Target>
                <Button
                  variant="subtle"
                  size="sm"
                  rightSection={<IconChevronDown size={14} />}
                >
                  Sort by: Newest
                </Button>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item>Newest First</Menu.Item>
                <Menu.Item>Oldest First</Menu.Item>
                <Menu.Item>Unread First</Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>

          {hasMessages ? (
            <Stack gap="sm">
              {messages.map((message) => (
                <MessageCard
                  key={message.id}
                  from={message.from}
                  subject={message.subject}
                  preview={message.preview}
                  date={message.date}
                  unread={message.unread}
                />
              ))}
            </Stack>
          ) : (
            <EmptyState
              icon={<EnvelopeIcon />}
              title="No messages"
              description="You don't have any messages from your providers yet."
            />
          )}
        </Tabs.Panel>

        <Tabs.Panel value="sent" pt="md">
          <EmptyState
            icon={<EnvelopeIcon />}
            title="No sent messages"
            description="Messages you send will appear here."
          />
        </Tabs.Panel>

        <Tabs.Panel value="archived" pt="md">
          <EmptyState
            icon={<EnvelopeIcon />}
            title="No archived messages"
            description="Archived messages will appear here."
          />
        </Tabs.Panel>
      </Tabs>
    </Box>
  )
}

