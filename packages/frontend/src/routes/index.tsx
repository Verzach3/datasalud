import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Title,
  Text,
  Card,
  Image,
  SimpleGrid,
  Box,
  Group,
  Paper,
  Stack,
  rem,
  ThemeIcon,
  UnstyledButton,
} from '@mantine/core'
import { IconChevronRight, IconExternalLink } from '@tabler/icons-react'
import { useAuth } from '../contexts/AuthContext'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const quickLinks = [
  {
    title: 'Pay My Bill',
    description: 'View your expense folio and manage your payments',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
    href: '/billing',
    external: true,
  },
  {
    title: 'Lab Results',
    description: 'View Lab work and test results, and track your health',
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&h=300&fit=crop',
    href: '/records/lab-results',
    external: false,
  },
  {
    title: 'Renew My Prescription',
    description: 'Renew your DataSalud prescriptions online easily',
    image:
      'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=300&fit=crop',
    href: '/records/prescriptions',
    external: true,
  },
  {
    title: 'Medications',
    description: 'View your medication history and current prescriptions',
    image:
      'https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=400&h=300&fit=crop',
    href: '/records/medications',
    external: false,
  },
]

function HomePage() {
  const { user } = useAuth()

  return (
    <Box>
      {/* Hero Section */}
      <Box
        style={{
          position: 'relative',
          borderRadius: rem(12),
          overflow: 'hidden',
          marginBottom: rem(24),
        }}
      >
        <Image
          src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=400&fit=crop"
          alt="Healthcare hero"
          h={280}
          style={{ filter: 'brightness(0.85)' }}
        />

        {/* Promotional Card */}
        <Paper
          shadow="md"
          p="md"
          radius="md"
          style={{
            position: 'absolute',
            bottom: rem(20),
            right: rem(20),
            maxWidth: 380,
            backgroundColor: 'white',
            cursor: 'pointer',
          }}
        >
          <Group justify="space-between" wrap="nowrap">
            <Stack gap={4}>
              <Text fw={600} size="md">
                Nominate your healthcare hero!
              </Text>
              <Text size="sm" c="dimmed">
                Did you have an exceptional experience? Say thank you by
                nominating them for a DataSalud Award.
              </Text>
            </Stack>
            <ThemeIcon
              variant="light"
              size="lg"
              radius="xl"
              color="blue"
              style={{ flexShrink: 0 }}
            >
              <IconChevronRight size={18} />
            </ThemeIcon>
          </Group>
        </Paper>
      </Box>

      {/* Greeting */}
      <Title order={2} mb="xs" fw={700}>
        Hello, {user?.firstName || 'there'}
      </Title>

      {/* Quick Links Section */}
      <Title order={4} mb="md" fw={600}>
        Quick Links
      </Title>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="lg">
        {quickLinks.map((link) => (
          <UnstyledButton
            key={link.title}
            component={Link}
            to={link.href}
            style={{ width: '100%' }}
          >
            <Card
              shadow="sm"
              padding={0}
              radius="md"
              withBorder
              style={{
                cursor: 'pointer',
                overflow: 'hidden',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              styles={{
                root: {
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: 'var(--mantine-shadow-md)',
                  },
                },
              }}
            >
              <Card.Section>
                <Image src={link.image} height={160} alt={link.title} />
              </Card.Section>

              <Box p="md">
                <Group justify="space-between" mb={5}>
                  <Text fw={600} size="md">
                    {link.title}
                  </Text>
                  {link.external ? (
                    <IconExternalLink size={16} color="#666" />
                  ) : (
                    <IconChevronRight size={16} color="#666" />
                  )}
                </Group>

                <Text size="sm" c="dimmed" lineClamp={2}>
                  {link.description}
                </Text>
              </Box>
            </Card>
          </UnstyledButton>
        ))}
      </SimpleGrid>
    </Box>
  )
}
