import { createFileRoute } from '@tanstack/react-router'
import {
  Title,
  Box,
  Paper,
  Text,
  Group,
  Stack,
  Badge,
  Button,
  ThemeIcon,
  Switch,
} from '@mantine/core'
import {
  IconBrandApple,
  IconBrandGoogle,
  IconActivity,
  IconPlus,
  IconTrash,
} from '@tabler/icons-react'
import { notifications } from '@mantine/notifications'
import { useState } from 'react'

export const Route = createFileRoute('/account/linked-accounts')({
  component: LinkedAccountsPage,
})

interface LinkedAccount {
  id: string
  name: string
  type: string
  icon: React.ReactNode
  connected: boolean
  lastSync?: string
  dataTypes: string[]
}

const availableIntegrations: LinkedAccount[] = [
  {
    id: 'apple-health',
    name: 'Apple Health',
    type: 'Health App',
    icon: <IconBrandApple size={24} />,
    connected: true,
    lastSync: '2 hours ago',
    dataTypes: ['Steps', 'Heart Rate', 'Sleep', 'Workouts'],
  },
  {
    id: 'google-fit',
    name: 'Google Fit',
    type: 'Fitness Tracker',
    icon: <IconBrandGoogle size={24} />,
    connected: false,
    dataTypes: ['Steps', 'Calories', 'Distance'],
  },
  {
    id: 'fitbit',
    name: 'Fitbit',
    type: 'Wearable Device',
    icon: <IconActivity size={24} />,
    connected: true,
    lastSync: '1 day ago',
    dataTypes: ['Steps', 'Heart Rate', 'Sleep', 'Weight'],
  },
]

function LinkedAccountsPage() {
  const [accounts, setAccounts] = useState(availableIntegrations)

  const toggleConnection = (id: string) => {
    setAccounts((prev) =>
      prev.map((account) =>
        account.id === id
          ? {
              ...account,
              connected: !account.connected,
              lastSync: !account.connected ? 'Just now' : account.lastSync,
            }
          : account
      )
    )

    const account = accounts.find((a) => a.id === id)
    if (account) {
      notifications.show({
        title: account.connected ? 'Account Disconnected' : 'Account Connected',
        message: account.connected
          ? `${account.name} has been disconnected.`
          : `${account.name} has been connected successfully.`,
        color: account.connected ? 'orange' : 'green',
      })
    }
  }

  return (
    <Box>
      <Group justify="space-between" mb="lg">
        <Box>
          <Title order={2} fw={700}>
            Linked Digital Accounts
          </Title>
          <Text size="sm" c="dimmed" mt="xs">
            Connect external health apps and devices to sync your health data
          </Text>
        </Box>
      </Group>

      <Stack gap="md">
        {accounts.map((account) => (
          <Paper key={account.id} shadow="xs" p="lg" radius="md" withBorder>
            <Group justify="space-between" wrap="nowrap">
              <Group gap="md" wrap="nowrap">
                <ThemeIcon
                  size={50}
                  radius="md"
                  variant="light"
                  color={account.connected ? 'blue' : 'gray'}
                >
                  {account.icon}
                </ThemeIcon>
                <Stack gap={4}>
                  <Group gap="sm">
                    <Text fw={600} size="md">
                      {account.name}
                    </Text>
                    <Badge
                      color={account.connected ? 'green' : 'gray'}
                      size="sm"
                      variant="light"
                    >
                      {account.connected ? 'Connected' : 'Not Connected'}
                    </Badge>
                  </Group>
                  <Text size="sm" c="dimmed">
                    {account.type}
                  </Text>
                  {account.connected && account.lastSync && (
                    <Text size="xs" c="dimmed">
                      Last synced: {account.lastSync}
                    </Text>
                  )}
                  <Group gap="xs" mt={4}>
                    {account.dataTypes.map((type) => (
                      <Badge key={type} size="xs" variant="outline" color="gray">
                        {type}
                      </Badge>
                    ))}
                  </Group>
                </Stack>
              </Group>

              <Stack gap="xs" align="flex-end">
                <Switch
                  checked={account.connected}
                  onChange={() => toggleConnection(account.id)}
                  size="md"
                />
                {account.connected && (
                  <Button
                    variant="subtle"
                    color="red"
                    size="xs"
                    leftSection={<IconTrash size={14} />}
                    onClick={() => toggleConnection(account.id)}
                  >
                    Disconnect
                  </Button>
                )}
              </Stack>
            </Group>
          </Paper>
        ))}
      </Stack>

      <Paper shadow="xs" p="lg" radius="md" withBorder mt="xl">
        <Group justify="space-between">
          <Stack gap={4}>
            <Text fw={500}>Don't see your app?</Text>
            <Text size="sm" c="dimmed">
              We're constantly adding new integrations. Request an integration
              and we'll let you know when it's available.
            </Text>
          </Stack>
          <Button variant="light" leftSection={<IconPlus size={18} />}>
            Request Integration
          </Button>
        </Group>
      </Paper>
    </Box>
  )
}

