import { createFileRoute } from '@tanstack/react-router'
import {
  Title,
  Tabs,
  Box,
  Group,
  Button,
} from '@mantine/core'
import { IconShare, IconChevronRight } from '@tabler/icons-react'
import { EmptyState, ClipboardQuestionIcon } from '../../components/EmptyState'

export const Route = createFileRoute('/records/sharing')({
  component: HealthRecordsSharingPage,
})

function HealthRecordsSharingPage() {
  return (
    <Box>
      <Group justify="space-between" align="flex-start" mb="lg">
        <Title order={2} fw={700}>
          Health Records Sharing
        </Title>

        <Button
          variant="subtle"
          rightSection={<IconChevronRight size={16} />}
          leftSection={<IconShare size={18} />}
        >
          Share My Records
        </Button>
      </Group>

      <Tabs defaultValue="shared-with-me" variant="unstyled">
        <Tabs.List style={{ borderBottom: '1px solid var(--mantine-color-gray-3)' }}>
          <Tabs.Tab
            value="shared-with-me"
            px="lg"
            py="md"
            styles={{
              tab: {
                fontWeight: 500,
                borderBottom: '3px solid transparent',
                '&[dataActive]': {
                  borderBottomColor: 'var(--mantine-color-green-6)',
                  color: 'var(--mantine-color-green-7)',
                },
              },
            }}
          >
            Shared with me
          </Tabs.Tab>
          <Tabs.Tab
            value="shared-with-others"
            px="lg"
            py="md"
            styles={{
              tab: {
                fontWeight: 500,
                borderBottom: '3px solid transparent',
                '&[dataActive]': {
                  borderBottomColor: 'var(--mantine-color-green-6)',
                  color: 'var(--mantine-color-green-7)',
                },
              },
            }}
          >
            Shared with others
          </Tabs.Tab>
          <Tabs.Tab
            value="history"
            px="lg"
            py="md"
            styles={{
              tab: {
                fontWeight: 500,
                borderBottom: '3px solid transparent',
                '&[dataActive]': {
                  borderBottomColor: 'var(--mantine-color-green-6)',
                  color: 'var(--mantine-color-green-7)',
                },
              },
            }}
          >
            History
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="shared-with-me">
          <EmptyState
            icon={<ClipboardQuestionIcon />}
            title="No one is sharing records with you"
            description="It appears that no one is sharing records with you."
          />
        </Tabs.Panel>

        <Tabs.Panel value="shared-with-others">
          <EmptyState
            icon={<ClipboardQuestionIcon />}
            title="You haven't shared any records"
            description="You can share your health records with family members or caregivers."
            action={{
              label: 'Share My Records',
              onClick: () => {},
            }}
          />
        </Tabs.Panel>

        <Tabs.Panel value="history">
          <EmptyState
            icon={<ClipboardQuestionIcon />}
            title="No sharing history"
            description="Your record sharing history will appear here."
          />
        </Tabs.Panel>
      </Tabs>
    </Box>
  )
}

