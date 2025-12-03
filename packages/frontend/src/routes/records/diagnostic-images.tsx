import { createFileRoute } from '@tanstack/react-router'
import { Title, Box } from '@mantine/core'
import { EmptyState, MedicalDocumentIcon } from '../../components/EmptyState'

export const Route = createFileRoute('/records/diagnostic-images')({
  component: DiagnosticImagesPage,
})

function DiagnosticImagesPage() {
  return (
    <Box>
      <Title order={2} fw={700} mb="xl">
        Diagnostic Images
      </Title>

      <EmptyState
        icon={<MedicalDocumentIcon />}
        title="No Diagnostic Images"
        description="You don't have any diagnostic images on file. When you have imaging studies like X-rays, MRIs, or CT scans, they will appear here."
      />
    </Box>
  )
}

