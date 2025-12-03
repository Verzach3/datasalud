import { createFileRoute } from '@tanstack/react-router'
import {
  Title,
  Box,
  Paper,
  TextInput,
  Group,
  Button,
  Stack,
  Grid,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import { notifications } from '@mantine/notifications'
import { IconCheck, IconDeviceFloppy } from '@tabler/icons-react'
import { useAuth } from '../../contexts/AuthContext'

export const Route = createFileRoute('/account/information')({
  component: MyInformationPage,
})

function MyInformationPage() {
  const { user, updateUser } = useAuth()

  const form = useForm({
    initialValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      dateOfBirth: user?.dateOfBirth || '',
      street: user?.address.street || '',
      city: user?.address.city || '',
      state: user?.address.state || '',
      zip: user?.address.zip || '',
      emergencyName: user?.emergencyContact.name || '',
      emergencyRelationship: user?.emergencyContact.relationship || '',
      emergencyPhone: user?.emergencyContact.phone || '',
    },
  })

  const handleSubmit = (values: typeof form.values) => {
    updateUser({
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      phone: values.phone,
      dateOfBirth: values.dateOfBirth,
      address: {
        street: values.street,
        city: values.city,
        state: values.state,
        zip: values.zip,
      },
      emergencyContact: {
        name: values.emergencyName,
        relationship: values.emergencyRelationship,
        phone: values.emergencyPhone,
      },
    })

    notifications.show({
      title: 'Information Updated',
      message: 'Your personal information has been saved successfully.',
      color: 'green',
      icon: <IconCheck size={18} />,
    })
  }

  return (
    <Box>
      <Title order={2} fw={700} mb="lg">
        My Information
      </Title>

      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="xl">
          {/* Personal Information */}
          <Paper shadow="xs" p="lg" radius="md" withBorder>
            <Title order={4} mb="md">
              Personal Information
            </Title>
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  label="First Name"
                  {...form.getInputProps('firstName')}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  label="Last Name"
                  {...form.getInputProps('lastName')}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  label="Email Address"
                  type="email"
                  {...form.getInputProps('email')}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  label="Phone Number"
                  {...form.getInputProps('phone')}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  label="Date of Birth"
                  type="date"
                  {...form.getInputProps('dateOfBirth')}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  label="Patient ID"
                  value={user?.patientId || ''}
                  disabled
                />
              </Grid.Col>
            </Grid>
          </Paper>

          {/* Address */}
          <Paper shadow="xs" p="lg" radius="md" withBorder>
            <Title order={4} mb="md">
              Address
            </Title>
            <Grid>
              <Grid.Col span={12}>
                <TextInput
                  label="Street Address"
                  {...form.getInputProps('street')}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 5 }}>
                <TextInput label="City" {...form.getInputProps('city')} />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 4 }}>
                <TextInput label="State" {...form.getInputProps('state')} />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 3 }}>
                <TextInput label="ZIP Code" {...form.getInputProps('zip')} />
              </Grid.Col>
            </Grid>
          </Paper>

          {/* Emergency Contact */}
          <Paper shadow="xs" p="lg" radius="md" withBorder>
            <Title order={4} mb="md">
              Emergency Contact
            </Title>
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  label="Contact Name"
                  {...form.getInputProps('emergencyName')}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  label="Relationship"
                  {...form.getInputProps('emergencyRelationship')}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  label="Phone Number"
                  {...form.getInputProps('emergencyPhone')}
                />
              </Grid.Col>
            </Grid>
          </Paper>

          <Group justify="flex-end">
            <Button
              type="submit"
              leftSection={<IconDeviceFloppy size={18} />}
              size="md"
            >
              Save Changes
            </Button>
          </Group>
        </Stack>
      </form>
    </Box>
  )
}

