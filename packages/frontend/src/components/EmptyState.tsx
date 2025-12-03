import { Box, Center, Stack, Text, Title, Button } from '@mantine/core'
import type { ReactNode } from 'react'

interface EmptyStateProps {
  icon: ReactNode
  title: string
  description: string
  action?: {
    label: string
    onClick?: () => void
    href?: string
  }
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <Center py={60}>
      <Stack align="center" gap="lg" maw={400}>
        {/* Decorative Icon Container */}
        <Box
          style={{
            position: 'relative',
            width: 160,
            height: 160,
          }}
        >
          {/* Green blob background */}
          <Box
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 120,
              height: 120,
              backgroundColor: 'var(--mantine-color-green-6)',
              borderRadius: '50%',
            }}
          />
          {/* Light green accent top right */}
          <Box
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              width: 45,
              height: 45,
              backgroundColor: 'var(--mantine-color-green-2)',
              borderRadius: '50%',
              opacity: 0.8,
            }}
          />
          {/* Icon container */}
          <Center
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            {icon}
          </Center>
          {/* Small circle accent */}
          <Box
            style={{
              position: 'absolute',
              top: 20,
              right: 25,
              width: 14,
              height: 14,
              backgroundColor: 'var(--mantine-color-blue-5)',
              borderRadius: '50%',
            }}
          />
        </Box>

        <Title order={3} fw={700} ta="center">
          {title}
        </Title>

        <Text size="sm" c="dimmed" ta="center">
          {description}
        </Text>

        {action && (
          <Button
            variant="filled"
            size="md"
            radius="md"
            onClick={action.onClick}
          >
            {action.label}
          </Button>
        )}
      </Stack>
    </Center>
  )
}

// Clipboard with question mark icon component
export function ClipboardQuestionIcon() {
  return (
    <Box
      style={{
        width: 70,
        height: 85,
        backgroundColor: 'var(--mantine-color-gray-1)',
        borderRadius: 8,
        border: '3px solid var(--mantine-color-blue-5)',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Clipboard clip */}
      <Box
        style={{
          position: 'absolute',
          top: -10,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 28,
          height: 16,
          backgroundColor: 'var(--mantine-color-blue-5)',
          borderRadius: 4,
        }}
      />
      {/* Question mark */}
      <Text size="xl" fw={700} c="green.6">
        ?
      </Text>
    </Box>
  )
}

// Medical document icon component
export function MedicalDocumentIcon() {
  return (
    <Box
      style={{
        width: 65,
        height: 80,
        backgroundColor: 'var(--mantine-color-gray-1)',
        borderRadius: 6,
        border: '2px solid var(--mantine-color-green-6)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
      }}
    >
      {/* Lines */}
      <Box
        style={{
          width: 35,
          height: 3,
          backgroundColor: 'var(--mantine-color-green-5)',
          borderRadius: 2,
        }}
      />
      <Box
        style={{
          width: 35,
          height: 3,
          backgroundColor: 'var(--mantine-color-green-5)',
          borderRadius: 2,
        }}
      />
      <Box
        style={{
          width: 25,
          height: 3,
          backgroundColor: 'var(--mantine-color-green-5)',
          borderRadius: 2,
        }}
      />
    </Box>
  )
}

// Envelope icon component
export function EnvelopeIcon() {
  return (
    <Box style={{ position: 'relative' }}>
      {/* Envelope body */}
      <Box
        style={{
          width: 80,
          height: 55,
          backgroundColor: 'var(--mantine-color-cyan-5)',
          borderRadius: 8,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Envelope flap */}
        <Box
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 30,
            backgroundColor: 'var(--mantine-color-blue-4)',
            clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
          }}
        />
      </Box>
      {/* Letter */}
      <Box
        style={{
          position: 'absolute',
          top: -20,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 55,
          height: 50,
          backgroundColor: 'white',
          borderRadius: 4,
          border: '2px solid var(--mantine-color-gray-3)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 3,
          padding: 8,
        }}
      >
        {/* Cross/Plus icon */}
        <Box
          style={{
            width: 16,
            height: 16,
            position: 'relative',
          }}
        >
          <Box
            style={{
              position: 'absolute',
              top: '50%',
              left: 0,
              right: 0,
              height: 3,
              backgroundColor: 'var(--mantine-color-red-5)',
              transform: 'translateY(-50%)',
            }}
          />
          <Box
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: 3,
              backgroundColor: 'var(--mantine-color-red-5)',
              transform: 'translateX(-50%)',
            }}
          />
        </Box>
        {/* Lines */}
        <Box
          style={{
            width: 30,
            height: 2,
            backgroundColor: 'var(--mantine-color-gray-4)',
            borderRadius: 1,
          }}
        />
        <Box
          style={{
            width: 25,
            height: 2,
            backgroundColor: 'var(--mantine-color-gray-4)',
            borderRadius: 1,
          }}
        />
      </Box>
    </Box>
  )
}

