import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Title,
  Box,
  Paper,
  Text,
  Group,
  Stack,
  Button,
  ThemeIcon,
  SimpleGrid,
  Card,
  Accordion,
  TextInput,
  Anchor,
} from '@mantine/core'
import {
  IconSearch,
  IconQuestionMark,
  IconPhone,
  IconMail,
  IconMessage,
  IconBook,
  IconHeartbeat,
  IconPill,
  IconCalendar,
  IconShield,
  IconChevronRight,
  IconExternalLink,
} from '@tabler/icons-react'
import { useState } from 'react'

export const Route = createFileRoute('/resources')({
  component: PatientResourcesPage,
})

const quickLinks = [
  {
    icon: IconCalendar,
    title: 'Schedule Appointment',
    href: '/appointments/schedule',
    color: 'blue',
  },
  {
    icon: IconPill,
    title: 'Refill Prescription',
    href: '/records/prescriptions',
    color: 'green',
  },
  {
    icon: IconHeartbeat,
    title: 'View Test Results',
    href: '/records/lab-results',
    color: 'red',
  },
  {
    icon: IconShield,
    title: 'Insurance Info',
    href: '/account/insurance',
    color: 'teal',
  },
]

const healthTopics = [
  { title: 'Diabetes Management', articles: 15 },
  { title: 'Heart Health', articles: 23 },
  { title: 'Mental Wellness', articles: 18 },
  { title: 'Nutrition & Diet', articles: 31 },
  { title: 'Exercise & Fitness', articles: 27 },
  { title: 'Preventive Care', articles: 12 },
]

const faqs = [
  {
    question: 'How do I schedule an appointment?',
    answer:
      'You can schedule an appointment through the DataSalud portal by clicking on "Appointments" in the navigation menu, then selecting "Schedule Appointment." You can also call our scheduling line at (555) 123-4567.',
  },
  {
    question: 'How do I access my medical records?',
    answer:
      'Your medical records are available in the "Records" section of your patient portal. You can view lab results, diagnostic images, medications, and more. You can also request physical copies by visiting our Document Center.',
  },
  {
    question: 'How do I request a prescription refill?',
    answer:
      'Navigate to Records > Medications or Records > Renew My Prescription. Select the medications you need refilled and submit your request. Your pharmacy will be notified and your prescription will be ready for pickup.',
  },
  {
    question: 'What should I do in case of an emergency?',
    answer:
      'For life-threatening emergencies, call 911 immediately. For urgent but non-life-threatening conditions, you can visit our Urgent Care centers or use our Same-Day Care virtual visit option.',
  },
  {
    question: 'How do I update my insurance information?',
    answer:
      'Go to Account > Health Insurance Cards to view and update your insurance information. You can add new insurance cards, update existing ones, or remove outdated information.',
  },
  {
    question: 'How do I contact my healthcare provider?',
    answer:
      'You can send secure messages to your healthcare providers through the Messages section. Select "Provider Messages" and compose a new message to your doctor.',
  },
]

function PatientResourcesPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <Box>
      <Title order={2} fw={700} mb="md">
        Patient Resources
      </Title>
      <Text size="sm" c="dimmed" mb="xl">
        Find helpful information, guides, and support for managing your health
      </Text>

      {/* Quick Links */}
      <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="md" mb="xl">
        {quickLinks.map((link) => (
          <Card
            key={link.title}
            shadow="sm"
            padding="lg"
            radius="md"
            withBorder
            component={Link}
            to={link.href}
            style={{ textDecoration: 'none', cursor: 'pointer' }}
          >
            <Stack align="center" gap="sm">
              <ThemeIcon size={50} radius="md" variant="light" color={link.color}>
                <link.icon size={26} />
              </ThemeIcon>
              <Text fw={500} ta="center" size="sm">
                {link.title}
              </Text>
            </Stack>
          </Card>
        ))}
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl" mb="xl">
        {/* Health Library */}
        <Paper shadow="xs" p="lg" radius="md" withBorder>
          <Group mb="md">
            <ThemeIcon size={40} radius="md" variant="light" color="blue">
              <IconBook size={22} />
            </ThemeIcon>
            <Title order={4}>Health Library</Title>
          </Group>
          <Text size="sm" c="dimmed" mb="md">
            Browse our collection of health articles and educational resources
          </Text>
          <Stack gap="xs">
            {healthTopics.map((topic) => (
              <Group
                key={topic.title}
                justify="space-between"
                p="xs"
                style={{
                  borderRadius: 'var(--mantine-radius-sm)',
                  cursor: 'pointer',
                }}
                className="hover-bg"
              >
                <Text size="sm">{topic.title}</Text>
                <Group gap="xs">
                  <Text size="xs" c="dimmed">
                    {topic.articles} articles
                  </Text>
                  <IconChevronRight size={16} color="var(--mantine-color-gray-5)" />
                </Group>
              </Group>
            ))}
          </Stack>
          <Button
            variant="light"
            fullWidth
            mt="md"
            rightSection={<IconExternalLink size={16} />}
          >
            Browse All Articles
          </Button>
        </Paper>

        {/* Contact Support */}
        <Paper shadow="xs" p="lg" radius="md" withBorder>
          <Group mb="md">
            <ThemeIcon size={40} radius="md" variant="light" color="green">
              <IconQuestionMark size={22} />
            </ThemeIcon>
            <Title order={4}>Need Help?</Title>
          </Group>
          <Text size="sm" c="dimmed" mb="md">
            Our support team is here to assist you
          </Text>
          <Stack gap="md">
            <Paper p="md" withBorder radius="md">
              <Group>
                <ThemeIcon variant="light" color="blue">
                  <IconPhone size={18} />
                </ThemeIcon>
                <Stack gap={0}>
                  <Text size="sm" fw={500}>
                    Call Us
                  </Text>
                  <Anchor size="sm">(555) 123-4567</Anchor>
                  <Text size="xs" c="dimmed">
                    Mon-Fri: 8AM-8PM, Sat: 9AM-5PM
                  </Text>
                </Stack>
              </Group>
            </Paper>

            <Paper p="md" withBorder radius="md">
              <Group>
                <ThemeIcon variant="light" color="green">
                  <IconMail size={18} />
                </ThemeIcon>
                <Stack gap={0}>
                  <Text size="sm" fw={500}>
                    Email Support
                  </Text>
                  <Anchor size="sm">support@datasalud.com</Anchor>
                  <Text size="xs" c="dimmed">
                    Response within 24 hours
                  </Text>
                </Stack>
              </Group>
            </Paper>

            <Paper p="md" withBorder radius="md">
              <Group>
                <ThemeIcon variant="light" color="violet">
                  <IconMessage size={18} />
                </ThemeIcon>
                <Stack gap={0}>
                  <Text size="sm" fw={500}>
                    Live Chat
                  </Text>
                  <Text size="xs" c="dimmed">
                    Available during business hours
                  </Text>
                  <Button size="xs" variant="light" mt="xs">
                    Start Chat
                  </Button>
                </Stack>
              </Group>
            </Paper>
          </Stack>
        </Paper>
      </SimpleGrid>

      {/* FAQs */}
      <Paper shadow="xs" p="lg" radius="md" withBorder>
        <Title order={4} mb="md">
          Frequently Asked Questions
        </Title>

        <TextInput
          placeholder="Search FAQs..."
          leftSection={<IconSearch size={16} />}
          mb="md"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <Accordion>
          {filteredFaqs.map((faq, index) => (
            <Accordion.Item key={index} value={`faq-${index}`}>
              <Accordion.Control>{faq.question}</Accordion.Control>
              <Accordion.Panel>
                <Text size="sm" c="dimmed">
                  {faq.answer}
                </Text>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>

        {filteredFaqs.length === 0 && (
          <Text size="sm" c="dimmed" ta="center" py="xl">
            No FAQs match your search. Try different keywords or contact support.
          </Text>
        )}
      </Paper>
    </Box>
  )
}

