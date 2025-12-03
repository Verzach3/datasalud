import { createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  Title,
  Box,
  Paper,
  Text,
  Group,
  Stack,
  Button,
  TextInput,
  Textarea,
  Select,
  Divider,
  ThemeIcon,
} from '@mantine/core'
import {
  IconSend,
  IconPaperclip,
  IconArrowLeft,
  IconCheck,
} from '@tabler/icons-react'
import { useState } from 'react'
import { notifications } from '@mantine/notifications'
import { useForm } from '@mantine/form'

export const Route = createFileRoute('/messages/compose')({
  component: ComposeMessagePage,
})

const providers = [
  { value: 'dr-martinez', label: 'Dr. Maria Martinez - Primary Care' },
  { value: 'dr-thompson', label: 'Dr. John Thompson - Primary Care' },
  { value: 'dr-wilson', label: 'Dr. Sarah Wilson - Cardiology' },
  { value: 'dr-johnson', label: 'Dr. James Johnson - Endocrinology' },
  { value: 'datasalud-lab', label: 'DataSalud Laboratory' },
  { value: 'datasalud-pharmacy', label: 'DataSalud Pharmacy' },
]

const messageTemplates = [
  { value: 'prescription', label: 'Prescription Refill Request' },
  { value: 'appointment', label: 'Appointment Question' },
  { value: 'results', label: 'Question About Test Results' },
  { value: 'symptoms', label: 'New Symptom or Concern' },
  { value: 'other', label: 'Other' },
]

const templateContent: Record<string, { subject: string; body: string }> = {
  prescription: {
    subject: 'Prescription Refill Request',
    body: 'Hello,\n\nI would like to request a refill for my prescription. Please let me know if you need any additional information.\n\nThank you.',
  },
  appointment: {
    subject: 'Question About My Appointment',
    body: 'Hello,\n\nI have a question regarding my upcoming appointment.\n\n[Please describe your question here]\n\nThank you.',
  },
  results: {
    subject: 'Question About Test Results',
    body: 'Hello,\n\nI recently received my test results and have some questions.\n\n[Please describe your questions here]\n\nThank you.',
  },
  symptoms: {
    subject: 'New Symptom or Health Concern',
    body: 'Hello,\n\nI would like to discuss a new symptom/concern I have been experiencing.\n\n[Please describe your symptoms here]\n\nThank you.',
  },
  other: {
    subject: '',
    body: '',
  },
}

function ComposeMessagePage() {
  const navigate = useNavigate()
  const [sending, setSending] = useState(false)

  const form = useForm({
    initialValues: {
      recipient: '',
      template: '',
      subject: '',
      message: '',
    },
    validate: {
      recipient: (value) => (!value ? 'Please select a recipient' : null),
      subject: (value) => (!value ? 'Subject is required' : null),
      message: (value) =>
        value.length < 10 ? 'Message must be at least 10 characters' : null,
    },
  })

  const handleTemplateChange = (value: string | null) => {
    if (value && templateContent[value]) {
      form.setValues({
        ...form.values,
        template: value,
        subject: templateContent[value].subject,
        message: templateContent[value].body,
      })
    }
  }

  const handleSubmit = async () => {
    setSending(true)

    // Simulate sending
    await new Promise((resolve) => setTimeout(resolve, 1500))

    notifications.show({
      title: 'Message Sent',
      message: 'Your message has been sent successfully.',
      color: 'green',
      icon: <IconCheck size={18} />,
    })

    setSending(false)
    navigate({ to: '/messages/provider' })
  }

  return (
    <Box>
      <Group mb="lg">
        <Button
          variant="subtle"
          leftSection={<IconArrowLeft size={16} />}
          onClick={() => navigate({ to: '/messages' })}
        >
          Back
        </Button>
        <Title order={2} fw={700}>
          New Message
        </Title>
      </Group>

      <Paper shadow="xs" p="lg" radius="md" withBorder>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="md">
            <Select
              label="To"
              placeholder="Select a recipient"
              data={providers}
              searchable
              {...form.getInputProps('recipient')}
            />

            <Select
              label="Message Template (Optional)"
              placeholder="Select a template to get started"
              data={messageTemplates}
              clearable
              value={form.values.template}
              onChange={handleTemplateChange}
            />

            <Divider />

            <TextInput
              label="Subject"
              placeholder="Enter message subject"
              {...form.getInputProps('subject')}
            />

            <Textarea
              label="Message"
              placeholder="Type your message here..."
              rows={10}
              {...form.getInputProps('message')}
            />

            <Group gap="xs">
              <Button
                variant="light"
                leftSection={<IconPaperclip size={16} />}
                size="sm"
              >
                Attach File
              </Button>
              <Text size="xs" c="dimmed">
                Max file size: 10MB
              </Text>
            </Group>

            <Divider />

            <Group justify="space-between">
              <Button
                variant="default"
                onClick={() => navigate({ to: '/messages' })}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                leftSection={<IconSend size={16} />}
                loading={sending}
              >
                Send Message
              </Button>
            </Group>
          </Stack>
        </form>
      </Paper>

      <Paper shadow="xs" p="md" radius="md" withBorder mt="lg">
        <Group>
          <ThemeIcon variant="light" color="blue" size="lg">
            <IconCheck size={18} />
          </ThemeIcon>
          <Stack gap={0}>
            <Text size="sm" fw={500}>
              Secure Messaging
            </Text>
            <Text size="xs" c="dimmed">
              All messages are encrypted and sent securely to your healthcare
              provider. Expect a response within 1-2 business days.
            </Text>
          </Stack>
        </Group>
      </Paper>
    </Box>
  )
}

