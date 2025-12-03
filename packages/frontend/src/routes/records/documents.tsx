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
} from '@mantine/core'
import {
  IconFileText,
  IconReportMedical,
  IconNotes,
  IconFolders,
  IconChevronRight,
} from '@tabler/icons-react'

export const Route = createFileRoute('/records/documents')({
  component: DocumentCenterPage,
})

interface DocumentCardProps {
  icon: React.ReactNode
  title: string
  href?: string
}

function DocumentCard({ icon, title, href = '#' }: DocumentCardProps) {
  return (
    <UnstyledButton component={Link} to={href} style={{ width: '100%' }}>
      <Paper
        shadow="xs"
        p="lg"
        radius="md"
        withBorder
        style={{
          cursor: 'pointer',
          transition: 'all 0.2s ease',
        }}
        styles={{
          root: {
            '&:hover': {
              boxShadow: 'var(--mantine-shadow-md)',
              borderColor: 'var(--mantine-color-green-4)',
            },
          },
        }}
      >
        <Group justify="space-between" wrap="nowrap">
          <Group gap="md" wrap="nowrap">
            <ThemeIcon size={48} radius="md" variant="light" color="green">
              {icon}
            </ThemeIcon>
            <Text fw={500} size="md">
              {title}
            </Text>
          </Group>
          <IconChevronRight size={20} color="var(--mantine-color-gray-5)" />
        </Group>
      </Paper>
    </UnstyledButton>
  )
}

const documentCategories = [
  {
    icon: <IconFileText size={24} />,
    title: 'Visit Documents',
  },
  {
    icon: <IconReportMedical size={24} />,
    title: 'Diagnostic Results',
  },
  {
    icon: <IconNotes size={24} />,
    title: 'Clinical Notes',
  },
  {
    icon: <IconFolders size={24} />,
    title: 'All Documents',
  },
]

function DocumentCenterPage() {
  return (
    <Box>
      <Title order={2} fw={700} mb="xl">
        Document Center
      </Title>

      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
        {documentCategories.map((category) => (
          <DocumentCard
            key={category.title}
            icon={category.icon}
            title={category.title}
          />
        ))}
      </SimpleGrid>
    </Box>
  )
}

