import { createFileRoute } from '@tanstack/react-router'
import {
  Title,
  Box,
  Paper,
  Select,
  Switch,
  Group,
  Button,
  Stack,
  Text,
  Divider,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import { notifications } from '@mantine/notifications'
import { IconCheck, IconDeviceFloppy } from '@tabler/icons-react'
import { useAuth } from '../../contexts/AuthContext'

export const Route = createFileRoute('/account/preferences')({
  component: CarePreferencesPage,
})

function CarePreferencesPage() {
  const { user, updatePreferences } = useAuth()

  const form = useForm({
    initialValues: {
      language: user?.preferences.language || 'English',
      appointmentReminders: user?.preferences.appointmentReminders ?? true,
      emailNotifications: user?.preferences.notifications.email ?? true,
      smsNotifications: user?.preferences.notifications.sms ?? true,
      pushNotifications: user?.preferences.notifications.push ?? false,
      preferredPharmacy: 'DataSalud Pharmacy - Main St',
      preferredProvider: 'Dr. Martinez',
      shareWithFamily: false,
    },
  })

  const handleSubmit = (values: typeof form.values) => {
    updatePreferences({
      language: values.language,
      appointmentReminders: values.appointmentReminders,
      notifications: {
        email: values.emailNotifications,
        sms: values.smsNotifications,
        push: values.pushNotifications,
      },
    })

    notifications.show({
      title: 'Preferences Saved',
      message: 'Your care preferences have been updated successfully.',
      color: 'green',
      icon: <IconCheck size={18} />,
    })
  }

  return (
    <Box>
      <Title order={2} fw={700} mb="lg">
        Care Preferences
      </Title>

      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="xl">
          {/* Language & Communication */}
          <Paper shadow="xs" p="lg" radius="md" withBorder>
            <Title order={4} mb="md">
              Language & Communication
            </Title>
            <Stack gap="md">
              <Select
                label="Preferred Language"
                data={['English', 'Spanish', 'Portuguese', 'French']}
                {...form.getInputProps('language')}
              />
            </Stack>
          </Paper>

          {/* Notification Preferences */}
          <Paper shadow="xs" p="lg" radius="md" withBorder>
            <Title order={4} mb="md">
              Notification Preferences
            </Title>
            <Stack gap="lg">
              <Switch
                label="Appointment Reminders"
                description="Receive reminders before your scheduled appointments"
                {...form.getInputProps('appointmentReminders', {
                  type: 'checkbox',
                })}
              />
              <Divider />
              <Text fw={500}>Notification Channels</Text>
              <Switch
                label="Email Notifications"
                description="Receive notifications via email"
                {...form.getInputProps('emailNotifications', {
                  type: 'checkbox',
                })}
              />
              <Switch
                label="SMS Notifications"
                description="Receive text message notifications"
                {...form.getInputProps('smsNotifications', { type: 'checkbox' })}
              />
              <Switch
                label="Push Notifications"
                description="Receive push notifications on your device"
                {...form.getInputProps('pushNotifications', {
                  type: 'checkbox',
                })}
              />
            </Stack>
          </Paper>

          {/* Healthcare Preferences */}
          <Paper shadow="xs" p="lg" radius="md" withBorder>
            <Title order={4} mb="md">
              Healthcare Preferences
            </Title>
            <Stack gap="md">
              <Select
                label="Preferred Pharmacy"
                data={[
                  'DataSalud Pharmacy - Main St',
                  'DataSalud Pharmacy - Oak Ave',
                  'CVS Pharmacy',
                  'Walgreens',
                ]}
                {...form.getInputProps('preferredPharmacy')}
              />
              <Select
                label="Preferred Primary Care Provider"
                data={[
                  'Dr. Martinez',
                  'Dr. Johnson',
                  'Dr. Wilson',
                  'Dr. Thompson',
                ]}
                {...form.getInputProps('preferredProvider')}
              />
              <Switch
                label="Share records with family members"
                description="Allow authorized family members to view your health records"
                {...form.getInputProps('shareWithFamily', { type: 'checkbox' })}
              />
            </Stack>
          </Paper>

          <Group justify="flex-end">
            <Button
              type="submit"
              leftSection={<IconDeviceFloppy size={18} />}
              size="md"
            >
              Save Preferences
            </Button>
          </Group>
        </Stack>
      </form>
    </Box>
  )
}

