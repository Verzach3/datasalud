import { createFileRoute } from '@tanstack/react-router'
import {
  Title,
  Box,
  Tabs,
  Group,
  Button,
  Menu,
} from '@mantine/core'
import { IconChevronDown, IconArrowLeft, IconPlus } from '@tabler/icons-react'
import { EmptyState, EnvelopeIcon } from '../../components/EmptyState'

export const Route = createFileRoute('/messages/telehealth')({
  component: TelehealthMessagesPage,
})

function TelehealthMessagesPage() {
  return (
    <Box>
      <Title order={2} fw={700} mb="lg">
        Messages
      </Title>

      <Tabs defaultValue="telehealth" variant="unstyled" mb="lg">
        <Tabs.List style={{ borderBottom: '3px solid var(--mantine-color-gray-2)' }}>
          <Tabs.Tab
            value="telehealth"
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
            Telehealth Messages
          </Tabs.Tab>
        </Tabs.List>
      </Tabs>

      <Group gap="md" mb="lg">
        <Button.Group>
          <Button variant="filled" size="sm">
            Inbox (0)
          </Button>
          <Button variant="default" size="sm">
            Sent
          </Button>
        </Button.Group>

        <Menu shadow="md" width={150}>
          <Menu.Target>
            <Button
              variant="subtle"
              size="sm"
              rightSection={<IconChevronDown size={14} />}
            >
              Sort
            </Button>
          </Menu.Target>
          <Menu.Dropdown>
            <Menu.Item>Newest First</Menu.Item>
            <Menu.Item>Oldest First</Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Group>

      <EmptyState
        icon={<EnvelopeIcon />}
        title="You have no messages."
        description="Please note, you are only able to send messages to providers that have previously sent you a message."
      />

      <Group justify="center" mt="xl" gap="md">
        <Button
          variant="outline"
          leftSection={<IconArrowLeft size={18} />}
        >
          Back
        </Button>
        <Button
          variant="light"
          leftSection={<IconPlus size={18} />}
          disabled
        >
          New Message
        </Button>
      </Group>
    </Box>
  )
}

