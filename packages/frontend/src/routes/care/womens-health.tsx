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
  List,
} from '@mantine/core'
import {
  IconHeart,
  IconCalendarPlus,
  IconChevronRight,
  IconBabyCarriage,
  IconFlower,
  IconShieldCheck,
  IconStethoscope,
} from '@tabler/icons-react'

export const Route = createFileRoute('/care/womens-health')({
  component: WomensHealthPage,
})

const services = [
  {
    icon: IconFlower,
    title: 'Gynecology',
    description: 'Comprehensive gynecological care including annual exams, screenings, and treatments',
    color: 'pink',
  },
  {
    icon: IconBabyCarriage,
    title: 'Obstetrics & Maternity',
    description: 'Complete prenatal care, delivery services, and postpartum support',
    color: 'violet',
  },
  {
    icon: IconShieldCheck,
    title: 'Breast Health',
    description: 'Mammography screenings, breast exams, and specialized breast care',
    color: 'teal',
  },
  {
    icon: IconHeart,
    title: 'Reproductive Health',
    description: 'Family planning, fertility services, and reproductive health management',
    color: 'red',
  },
]

const quickLinks = [
  { title: 'Schedule Mammogram', href: '/appointments/schedule' },
  { title: 'Prenatal Appointment', href: '/appointments/schedule' },
  { title: 'Annual Well-Woman Exam', href: '/appointments/schedule' },
  { title: 'Find an OB/GYN', href: '/care/locations' },
]

function WomensHealthPage() {
  return (
    <Box>
      {/* Hero Section */}
      <Paper
        shadow="sm"
        radius="md"
        p="xl"
        mb="xl"
        style={{
          background: 'linear-gradient(135deg, var(--mantine-color-pink-5) 0%, var(--mantine-color-violet-5) 100%)',
          color: 'white',
        }}
      >
        <Group justify="space-between" align="center">
          <Stack gap="md" maw={500}>
            <Title order={2} c="white">
              Women's Health Services
            </Title>
            <Text size="lg" opacity={0.95}>
              Comprehensive care tailored to every stage of a woman's life, from
              adolescence through menopause and beyond.
            </Text>
            <Button
              size="md"
              variant="white"
              color="pink"
              leftSection={<IconCalendarPlus size={18} />}
              component={Link}
              to="/appointments/schedule"
            >
              Schedule Appointment
            </Button>
          </Stack>
          <ThemeIcon size={120} radius="xl" variant="white" color="pink">
            <IconHeart size={60} />
          </ThemeIcon>
        </Group>
      </Paper>

      {/* Services */}
      <Title order={3} mb="md">
        Our Services
      </Title>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" mb="xl">
        {services.map((service) => (
          <Card
            key={service.title}
            shadow="sm"
            padding="lg"
            radius="md"
            withBorder
          >
            <Group wrap="nowrap" align="flex-start">
              <ThemeIcon
                size={50}
                radius="md"
                variant="light"
                color={service.color}
              >
                <service.icon size={26} />
              </ThemeIcon>
              <Stack gap="xs">
                <Text fw={600} size="lg">
                  {service.title}
                </Text>
                <Text size="sm" c="dimmed">
                  {service.description}
                </Text>
                <Button
                  variant="subtle"
                  rightSection={<IconChevronRight size={16} />}
                  size="sm"
                  p={0}
                  h="auto"
                >
                  Learn More
                </Button>
              </Stack>
            </Group>
          </Card>
        ))}
      </SimpleGrid>

      {/* Quick Links */}
      <Title order={3} mb="md">
        Quick Actions
      </Title>
      <SimpleGrid cols={{ base: 2, md: 4 }} spacing="md" mb="xl">
        {quickLinks.map((link) => (
          <Button
            key={link.title}
            variant="light"
            component={Link}
            to={link.href}
            fullWidth
            h="auto"
            py="md"
          >
            {link.title}
          </Button>
        ))}
      </SimpleGrid>

      {/* Info Section */}
      <Paper shadow="xs" p="lg" radius="md" withBorder>
        <Group wrap="nowrap" align="flex-start">
          <ThemeIcon size={50} radius="md" variant="light" color="blue">
            <IconStethoscope size={26} />
          </ThemeIcon>
          <Stack gap="xs">
            <Text fw={600} size="lg">
              Recommended Screenings
            </Text>
            <Text size="sm" c="dimmed" mb="sm">
              Stay on top of your health with these recommended screenings:
            </Text>
            <List size="sm" spacing="xs">
              <List.Item>
                <Text span fw={500}>Mammogram:</Text> Starting at age 40, or earlier based on risk factors
              </List.Item>
              <List.Item>
                <Text span fw={500}>Pap Smear:</Text> Every 3 years starting at age 21
              </List.Item>
              <List.Item>
                <Text span fw={500}>Bone Density:</Text> Starting at age 65, or earlier if at risk
              </List.Item>
              <List.Item>
                <Text span fw={500}>Annual Well-Woman Exam:</Text> Yearly for all women
              </List.Item>
            </List>
          </Stack>
        </Group>
      </Paper>
    </Box>
  )
}

