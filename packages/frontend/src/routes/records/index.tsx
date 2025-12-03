import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Title,
  Box,
  SimpleGrid,
  Paper,
  Group,
  Text,
  ThemeIcon,
  UnstyledButton,
  Stack,
} from '@mantine/core'
import {
  IconShareOff,
  IconTestPipe,
  IconReportMedical,
  IconPhoto,
  IconFolders,
  IconAlertCircle,
  IconHeartbeat,
  IconVaccine,
  IconPill,
  IconPrescription,
  IconActivityHeartbeat,
  IconStethoscope,
  IconChevronRight,
} from '@tabler/icons-react'

export const Route = createFileRoute('/records/')({
  component: RecordsPage,
})

const recordCategories = [
  {
    icon: IconShareOff,
    title: 'Manage Records Sharing',
    description: 'Share your health records with others',
    href: '/records/sharing',
    color: 'blue',
  },
  {
    icon: IconTestPipe,
    title: 'Lab Results',
    description: 'View your laboratory test results',
    href: '/records/lab-results',
    color: 'teal',
  },
  {
    icon: IconReportMedical,
    title: 'Diagnostic Results',
    description: 'View diagnostic test results',
    href: '/records/diagnostic-results',
    color: 'green',
  },
  {
    icon: IconPhoto,
    title: 'Diagnostic Images',
    description: 'View X-rays, MRIs, and other images',
    href: '/records/diagnostic-images',
    color: 'cyan',
  },
  {
    icon: IconFolders,
    title: 'Document Center',
    description: 'Access all your medical documents',
    href: '/records/documents',
    color: 'indigo',
  },
  {
    icon: IconAlertCircle,
    title: 'Allergies',
    description: 'View your recorded allergies',
    href: '/records/allergies',
    color: 'red',
  },
  {
    icon: IconHeartbeat,
    title: 'Health Conditions',
    description: 'View your health conditions',
    href: '/records/conditions',
    color: 'pink',
  },
  {
    icon: IconVaccine,
    title: 'Immunizations',
    description: 'View your vaccination history',
    href: '/records/immunizations',
    color: 'lime',
  },
  {
    icon: IconPill,
    title: 'Medications',
    description: 'View your current medications',
    href: '/records/medications',
    color: 'grape',
  },
  {
    icon: IconPrescription,
    title: 'Renew Prescription',
    description: 'Request prescription refills',
    href: '/records/prescriptions',
    color: 'green',
  },
  {
    icon: IconActivityHeartbeat,
    title: 'Clinical Vitals',
    description: 'View your vital measurements',
    href: '/records/vitals',
    color: 'blue',
  },
  {
    icon: IconStethoscope,
    title: 'Procedures',
    description: 'View your procedure history',
    href: '/records/procedures',
    color: 'violet',
  },
]

function RecordsPage() {
  return (
    <Box>
      <Title order={2} fw={700} mb="md">
        My Health Records
      </Title>

      <Text size="sm" c="dimmed" mb="xl">
        Access and manage all your health information in one place.
      </Text>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
        {recordCategories.map((category) => (
          <UnstyledButton
            key={category.href}
            component={Link}
            to={category.href}
            style={{ width: '100%' }}
          >
            <Paper
              shadow="xs"
              p="lg"
              radius="md"
              withBorder
              style={{
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                height: '100%',
              }}
              styles={{
                root: {
                  '&:hover': {
                    boxShadow: 'var(--mantine-shadow-md)',
                    borderColor: `var(--mantine-color-${category.color}-4)`,
                  },
                },
              }}
            >
              <Group justify="space-between" wrap="nowrap" align="flex-start">
                <Group gap="md" wrap="nowrap" align="flex-start">
                  <ThemeIcon
                    size={48}
                    radius="md"
                    variant="light"
                    color={category.color}
                  >
                    <category.icon size={24} />
                  </ThemeIcon>
                  <Stack gap={4}>
                    <Text fw={600} size="md">
                      {category.title}
                    </Text>
                    <Text size="xs" c="dimmed">
                      {category.description}
                    </Text>
                  </Stack>
                </Group>
                <IconChevronRight
                  size={18}
                  color="var(--mantine-color-gray-5)"
                  style={{ flexShrink: 0 }}
                />
              </Group>
            </Paper>
          </UnstyledButton>
        ))}
      </SimpleGrid>
    </Box>
  )
}

