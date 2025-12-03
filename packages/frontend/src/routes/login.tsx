import { createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  TextInput,
  PasswordInput,
  Button,
  Paper,
  Title,
  Text,
  Anchor,
  Stack,
  Divider,
  Box,
  Group,
  Alert,
  LoadingOverlay,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import { notifications } from '@mantine/notifications'
import { IconAlertCircle, IconCheck } from '@tabler/icons-react'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

export const Route = createFileRoute('/login')({
  component: LoginPage,
})

function LoginPage() {
  const navigate = useNavigate()
  const { login, isLoading } = useAuth()
  const [error, setError] = useState<string | null>(null)

  const form = useForm({
    initialValues: {
      username: '',
      password: '',
    },
    validate: {
      username: (value) => (value.length < 1 ? 'Username is required' : null),
      password: (value) => (value.length < 1 ? 'Password is required' : null),
    },
  })

  const handleSubmit = async (values: typeof form.values) => {
    setError(null)
    
    const success = await login(values.username, values.password)
    
    if (success) {
      notifications.show({
        title: 'Welcome back!',
        message: 'You have successfully logged in.',
        color: 'green',
        icon: <IconCheck size={18} />,
      })
      navigate({ to: '/' })
    } else {
      setError('Invalid username or password. Please try again.')
    }
  }

  return (
    <Box
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa',
      }}
    >
      <Paper
        shadow="md"
        p="xl"
        radius="md"
        style={{ width: '100%', maxWidth: 420, position: 'relative' }}
      >
        <LoadingOverlay visible={isLoading} />
        
        <Title order={2} ta="center" mb="lg" fw={700}>
          Log In
        </Title>

        {error && (
          <Alert
            icon={<IconAlertCircle size={18} />}
            color="red"
            mb="md"
            variant="light"
          >
            {error}
          </Alert>
        )}

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="md">
            <TextInput
              label="Username"
              placeholder="Enter your username"
              size="md"
              radius="md"
              {...form.getInputProps('username')}
              styles={{
                input: {
                  height: 50,
                },
              }}
            />

            <PasswordInput
              label="Password"
              placeholder="Enter your password"
              size="md"
              radius="md"
              {...form.getInputProps('password')}
              styles={{
                input: {
                  height: 50,
                },
              }}
            />

            <Button
              type="submit"
              fullWidth
              size="lg"
              radius="xl"
              mt="md"
              loading={isLoading}
              styles={{
                root: {
                  height: 50,
                },
              }}
            >
              Sign in
            </Button>
          </Stack>
        </form>

        <Divider my="xl" />

        <Stack gap="sm" align="center">
          <Text fw={600} size="md">
            Need Help Signing In?
          </Text>

          <Group gap="xs">
            <Text c="dimmed" size="sm">
              Don't have an account?
            </Text>
            <Anchor size="sm" fw={600}>
              Create Account
            </Anchor>
          </Group>

          <Group gap="xs">
            <Anchor size="sm" fw={500}>
              Forgot Username
            </Anchor>
            <Text c="dimmed" size="sm">
              |
            </Text>
            <Anchor size="sm" fw={500}>
              Forgot Password
            </Anchor>
          </Group>

          <Text size="xs" c="dimmed" ta="center" mt="sm" maw={320}>
            You can use your existing credentials for DataSalud (Patient Portal)
            to Sign in.
          </Text>
          
          <Text size="xs" c="dimmed" ta="center" mt="xs">
            <Text span fw={500}>Demo:</Text> Enter any username and password to log in
          </Text>
        </Stack>
      </Paper>
    </Box>
  )
}
