import { createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  Title,
  Box,
  Paper,
  PasswordInput,
  Switch,
  Group,
  Button,
  Stack,
  Text,
  Divider,
  Modal,
  Alert,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import { useDisclosure } from '@mantine/hooks'
import { notifications } from '@mantine/notifications'
import {
  IconCheck,
  IconShield,
  IconTrash,
  IconAlertTriangle,
  IconLogout,
} from '@tabler/icons-react'
import { useAuth } from '../../contexts/AuthContext'

export const Route = createFileRoute('/account/settings')({
  component: SettingsPage,
})

function SettingsPage() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [deleteModalOpened, { open: openDeleteModal, close: closeDeleteModal }] =
    useDisclosure(false)

  const passwordForm = useForm({
    initialValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
    validate: {
      currentPassword: (value) =>
        value.length < 1 ? 'Current password is required' : null,
      newPassword: (value) =>
        value.length < 8 ? 'Password must be at least 8 characters' : null,
      confirmPassword: (value, values) =>
        value !== values.newPassword ? 'Passwords do not match' : null,
    },
  })

  const handlePasswordChange = () => {
    // Simulate password change
    notifications.show({
      title: 'Password Changed',
      message: 'Your password has been updated successfully.',
      color: 'green',
      icon: <IconCheck size={18} />,
    })
    passwordForm.reset()
  }

  const handleLogout = () => {
    logout()
    navigate({ to: '/login' })
  }

  const handleDeleteAccount = () => {
    // Simulate account deletion
    closeDeleteModal()
    logout()
    navigate({ to: '/login' })
    notifications.show({
      title: 'Account Deleted',
      message: 'Your account has been deleted.',
      color: 'red',
    })
  }

  return (
    <Box>
      <Title order={2} fw={700} mb="lg">
        Settings
      </Title>

      <Stack gap="xl">
        {/* Security Settings */}
        <Paper shadow="xs" p="lg" radius="md" withBorder>
          <Group mb="md">
            <IconShield size={24} color="var(--mantine-color-blue-6)" />
            <Title order={4}>Security</Title>
          </Group>

          <form onSubmit={passwordForm.onSubmit(handlePasswordChange)}>
            <Stack gap="md">
              <PasswordInput
                label="Current Password"
                placeholder="Enter your current password"
                {...passwordForm.getInputProps('currentPassword')}
              />
              <PasswordInput
                label="New Password"
                placeholder="Enter your new password"
                {...passwordForm.getInputProps('newPassword')}
              />
              <PasswordInput
                label="Confirm New Password"
                placeholder="Confirm your new password"
                {...passwordForm.getInputProps('confirmPassword')}
              />
              <Group justify="flex-end">
                <Button type="submit">Change Password</Button>
              </Group>
            </Stack>
          </form>

          <Divider my="lg" />

          <Stack gap="md">
            <Switch
              label="Two-Factor Authentication"
              description="Add an extra layer of security to your account"
              defaultChecked
            />
            <Switch
              label="Login Notifications"
              description="Get notified when someone logs into your account"
              defaultChecked
            />
          </Stack>
        </Paper>

        {/* Privacy Settings */}
        <Paper shadow="xs" p="lg" radius="md" withBorder>
          <Title order={4} mb="md">
            Privacy
          </Title>
          <Stack gap="md">
            <Switch
              label="Profile Visibility"
              description="Allow healthcare providers to see your basic profile"
              defaultChecked
            />
            <Switch
              label="Activity Status"
              description="Show when you were last active"
            />
            <Switch
              label="Marketing Communications"
              description="Receive news and updates about DataSalud services"
            />
          </Stack>
        </Paper>

        {/* Session */}
        <Paper shadow="xs" p="lg" radius="md" withBorder>
          <Title order={4} mb="md">
            Session
          </Title>
          <Stack gap="md">
            <Text size="sm" c="dimmed">
              Sign out of your current session. You will need to log in again to
              access your account.
            </Text>
            <Button
              variant="outline"
              color="orange"
              leftSection={<IconLogout size={18} />}
              onClick={handleLogout}
              style={{ alignSelf: 'flex-start' }}
            >
              Sign Out
            </Button>
          </Stack>
        </Paper>

        {/* Danger Zone */}
        <Paper shadow="xs" p="lg" radius="md" withBorder>
          <Title order={4} mb="md" c="red">
            Danger Zone
          </Title>
          <Alert
            icon={<IconAlertTriangle size={18} />}
            color="red"
            variant="light"
            mb="md"
          >
            Deleting your account is permanent and cannot be undone. All your
            data will be lost.
          </Alert>
          <Button
            variant="outline"
            color="red"
            leftSection={<IconTrash size={18} />}
            onClick={openDeleteModal}
          >
            Delete Account
          </Button>
        </Paper>
      </Stack>

      {/* Delete Confirmation Modal */}
      <Modal
        opened={deleteModalOpened}
        onClose={closeDeleteModal}
        title="Delete Account"
        centered
      >
        <Stack gap="md">
          <Alert icon={<IconAlertTriangle size={18} />} color="red">
            This action cannot be undone. All your health records, appointments,
            and messages will be permanently deleted.
          </Alert>
          <Text size="sm">
            Are you sure you want to delete your account?
          </Text>
          <Group justify="flex-end">
            <Button variant="default" onClick={closeDeleteModal}>
              Cancel
            </Button>
            <Button color="red" onClick={handleDeleteAccount}>
              Yes, Delete My Account
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Box>
  )
}

