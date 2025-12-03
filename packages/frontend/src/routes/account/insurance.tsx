import { createFileRoute } from '@tanstack/react-router'
import {
  Title,
  Box,
  Paper,
  Text,
  Group,
  Stack,
  Badge,
  Button,
  ThemeIcon,
  Divider,
  CopyButton,
  ActionIcon,
  Tooltip,
} from '@mantine/core'
import {
  IconId,
  IconCopy,
  IconCheck,
  IconPlus,
  IconDownload,
} from '@tabler/icons-react'
import { useAuth } from '../../contexts/AuthContext'

export const Route = createFileRoute('/account/insurance')({
  component: InsuranceCardsPage,
})

function InsuranceCardsPage() {
  const { user } = useAuth()

  const insuranceCards = [
    {
      id: '1',
      type: 'Primary',
      provider: user?.insurance.provider || 'BlueCross BlueShield',
      memberId: user?.insurance.memberId || 'XYZ123456789',
      groupNumber: user?.insurance.groupNumber || 'GRP-987654',
      planType: 'PPO',
      effectiveDate: '01/01/2024',
      copay: {
        primaryCare: '$25',
        specialist: '$50',
        urgentCare: '$75',
        emergency: '$250',
      },
    },
    {
      id: '2',
      type: 'Dental',
      provider: 'Delta Dental',
      memberId: 'DD-987654321',
      groupNumber: 'DEN-123456',
      planType: 'Basic',
      effectiveDate: '01/01/2024',
      copay: {
        preventive: '$0',
        basic: '20%',
        major: '50%',
      },
    },
  ]

  return (
    <Box>
      <Group justify="space-between" mb="lg">
        <Title order={2} fw={700}>
          Health Insurance Cards
        </Title>
        <Button leftSection={<IconPlus size={18} />} variant="light">
          Add Insurance
        </Button>
      </Group>

      <Stack gap="lg">
        {insuranceCards.map((card) => (
          <Paper
            key={card.id}
            shadow="sm"
            p={0}
            radius="md"
            withBorder
            style={{ overflow: 'hidden' }}
          >
            {/* Card Header */}
            <Box
              p="md"
              style={{
                backgroundColor: 'var(--mantine-color-blue-6)',
                color: 'white',
              }}
            >
              <Group justify="space-between">
                <Group>
                  <ThemeIcon size={40} radius="md" variant="white" color="blue">
                    <IconId size={24} />
                  </ThemeIcon>
                  <Stack gap={0}>
                    <Text fw={700} size="lg">
                      {card.provider}
                    </Text>
                    <Text size="sm" opacity={0.9}>
                      {card.planType} Plan
                    </Text>
                  </Stack>
                </Group>
                <Badge color="white" variant="outline" size="lg">
                  {card.type}
                </Badge>
              </Group>
            </Box>

            {/* Card Body */}
            <Box p="lg">
              <Stack gap="md">
                <Group justify="space-between">
                  <Box>
                    <Text size="xs" c="dimmed" tt="uppercase">
                      Member ID
                    </Text>
                    <Group gap="xs">
                      <Text fw={600}>{card.memberId}</Text>
                      <CopyButton value={card.memberId}>
                        {({ copied, copy }) => (
                          <Tooltip
                            label={copied ? 'Copied!' : 'Copy'}
                            withArrow
                          >
                            <ActionIcon
                              variant="subtle"
                              color={copied ? 'green' : 'gray'}
                              onClick={copy}
                              size="sm"
                            >
                              {copied ? (
                                <IconCheck size={14} />
                              ) : (
                                <IconCopy size={14} />
                              )}
                            </ActionIcon>
                          </Tooltip>
                        )}
                      </CopyButton>
                    </Group>
                  </Box>
                  <Box>
                    <Text size="xs" c="dimmed" tt="uppercase">
                      Group Number
                    </Text>
                    <Group gap="xs">
                      <Text fw={600}>{card.groupNumber}</Text>
                      <CopyButton value={card.groupNumber}>
                        {({ copied, copy }) => (
                          <Tooltip
                            label={copied ? 'Copied!' : 'Copy'}
                            withArrow
                          >
                            <ActionIcon
                              variant="subtle"
                              color={copied ? 'green' : 'gray'}
                              onClick={copy}
                              size="sm"
                            >
                              {copied ? (
                                <IconCheck size={14} />
                              ) : (
                                <IconCopy size={14} />
                              )}
                            </ActionIcon>
                          </Tooltip>
                        )}
                      </CopyButton>
                    </Group>
                  </Box>
                  <Box>
                    <Text size="xs" c="dimmed" tt="uppercase">
                      Effective Date
                    </Text>
                    <Text fw={600}>{card.effectiveDate}</Text>
                  </Box>
                </Group>

                <Divider />

                <Box>
                  <Text size="sm" fw={500} mb="xs">
                    Copays
                  </Text>
                  <Group gap="xl">
                    {Object.entries(card.copay).map(([key, value]) => (
                      <Box key={key}>
                        <Text size="xs" c="dimmed" tt="capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </Text>
                        <Text fw={600}>{value}</Text>
                      </Box>
                    ))}
                  </Group>
                </Box>

                <Group justify="flex-end" mt="sm">
                  <Button
                    variant="light"
                    leftSection={<IconDownload size={16} />}
                    size="sm"
                  >
                    Download Card
                  </Button>
                </Group>
              </Stack>
            </Box>
          </Paper>
        ))}
      </Stack>
    </Box>
  )
}

