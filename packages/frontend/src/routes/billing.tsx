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
  SimpleGrid,
  Card,
  Table,
  Tabs,
  Modal,
  NumberInput,
  Select,
  Divider,
  Progress,
} from '@mantine/core'
import {
  IconReceipt,
  IconCreditCard,
  IconCalendar,
  IconDownload,
  IconClock,
  IconCheck,
  IconFileInvoice,
} from '@tabler/icons-react'
import { useState } from 'react'
import { useDisclosure } from '@mantine/hooks'
import { notifications } from '@mantine/notifications'

export const Route = createFileRoute('/billing')({
  component: BillingPage,
})

const accountSummary = {
  totalBalance: 450.0,
  lastPayment: { amount: 125.0, date: '02/01/2024' },
  nextDue: { amount: 150.0, date: '03/15/2024' },
  paymentPlan: { remaining: 300.0, monthlyPayment: 75.0 },
}

const recentStatements = [
  {
    id: '1',
    date: '02/15/2024',
    description: 'Office Visit - Dr. Martinez',
    amount: 150.0,
    status: 'Due',
    dueDate: '03/15/2024',
  },
  {
    id: '2',
    date: '02/05/2024',
    description: 'Lab Work - Blood Panel',
    amount: 75.0,
    status: 'Due',
    dueDate: '03/05/2024',
  },
  {
    id: '3',
    date: '01/20/2024',
    description: 'Annual Physical',
    amount: 0.0,
    status: 'Covered',
    dueDate: '-',
  },
  {
    id: '4',
    date: '01/15/2024',
    description: 'Cardiology Consultation',
    amount: 125.0,
    status: 'Paid',
    dueDate: '02/15/2024',
    paidDate: '02/01/2024',
  },
]

const paymentHistory = [
  {
    id: '1',
    date: '02/01/2024',
    method: 'Credit Card ****4242',
    amount: 125.0,
    reference: 'PAY-2024-0201',
  },
  {
    id: '2',
    date: '01/15/2024',
    method: 'Bank Transfer',
    amount: 200.0,
    reference: 'PAY-2024-0115',
  },
  {
    id: '3',
    date: '12/20/2023',
    method: 'Credit Card ****4242',
    amount: 150.0,
    reference: 'PAY-2023-1220',
  },
]

function BillingPage() {
  const [paymentModalOpened, { open: openPaymentModal, close: closePaymentModal }] =
    useDisclosure(false)
  const [paymentAmount, setPaymentAmount] = useState<number | ''>(accountSummary.totalBalance)

  const handlePayment = () => {
    notifications.show({
      title: 'Payment Successful',
      message: `Your payment of $${paymentAmount} has been processed.`,
      color: 'green',
      icon: <IconCheck size={18} />,
    })
    closePaymentModal()
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Paid':
        return 'green'
      case 'Covered':
        return 'blue'
      case 'Due':
        return 'orange'
      case 'Overdue':
        return 'red'
      default:
        return 'gray'
    }
  }

  return (
    <Box>
      <Title order={2} fw={700} mb="lg">
        Pay My Bill
      </Title>

      {/* Account Summary */}
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md" mb="xl">
        <Card shadow="sm" padding="lg" radius="md" withBorder>
          <Group justify="space-between" mb="xs">
            <Text size="sm" c="dimmed">
              Total Balance
            </Text>
            <ThemeIcon variant="light" color="red" size="sm">
              <IconReceipt size={14} />
            </ThemeIcon>
          </Group>
          <Text size="xl" fw={700} c="red">
            ${accountSummary.totalBalance.toFixed(2)}
          </Text>
          <Button
            fullWidth
            mt="md"
            onClick={openPaymentModal}
            leftSection={<IconCreditCard size={16} />}
          >
            Pay Now
          </Button>
        </Card>

        <Card shadow="sm" padding="lg" radius="md" withBorder>
          <Group justify="space-between" mb="xs">
            <Text size="sm" c="dimmed">
              Last Payment
            </Text>
            <ThemeIcon variant="light" color="green" size="sm">
              <IconCheck size={14} />
            </ThemeIcon>
          </Group>
          <Text size="xl" fw={700}>
            ${accountSummary.lastPayment.amount.toFixed(2)}
          </Text>
          <Text size="xs" c="dimmed" mt="xs">
            Paid on {accountSummary.lastPayment.date}
          </Text>
        </Card>

        <Card shadow="sm" padding="lg" radius="md" withBorder>
          <Group justify="space-between" mb="xs">
            <Text size="sm" c="dimmed">
              Next Payment Due
            </Text>
            <ThemeIcon variant="light" color="orange" size="sm">
              <IconCalendar size={14} />
            </ThemeIcon>
          </Group>
          <Text size="xl" fw={700}>
            ${accountSummary.nextDue.amount.toFixed(2)}
          </Text>
          <Text size="xs" c="dimmed" mt="xs">
            Due by {accountSummary.nextDue.date}
          </Text>
        </Card>

        <Card shadow="sm" padding="lg" radius="md" withBorder>
          <Group justify="space-between" mb="xs">
            <Text size="sm" c="dimmed">
              Payment Plan
            </Text>
            <ThemeIcon variant="light" color="blue" size="sm">
              <IconClock size={14} />
            </ThemeIcon>
          </Group>
          <Text size="xl" fw={700}>
            ${accountSummary.paymentPlan.monthlyPayment}/mo
          </Text>
          <Progress
            value={
              ((accountSummary.totalBalance - accountSummary.paymentPlan.remaining) /
                accountSummary.totalBalance) *
              100
            }
            size="sm"
            mt="xs"
          />
          <Text size="xs" c="dimmed" mt="xs">
            ${accountSummary.paymentPlan.remaining} remaining
          </Text>
        </Card>
      </SimpleGrid>

      {/* Statements and History */}
      <Tabs defaultValue="statements">
        <Tabs.List mb="md">
          <Tabs.Tab value="statements" leftSection={<IconFileInvoice size={16} />}>
            Statements
          </Tabs.Tab>
          <Tabs.Tab value="history" leftSection={<IconReceipt size={16} />}>
            Payment History
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="statements">
          <Paper shadow="xs" radius="md" withBorder>
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Date</Table.Th>
                  <Table.Th>Description</Table.Th>
                  <Table.Th>Amount</Table.Th>
                  <Table.Th>Due Date</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Actions</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {recentStatements.map((statement) => (
                  <Table.Tr key={statement.id}>
                    <Table.Td>{statement.date}</Table.Td>
                    <Table.Td>{statement.description}</Table.Td>
                    <Table.Td fw={500}>
                      {statement.amount > 0
                        ? `$${statement.amount.toFixed(2)}`
                        : '-'}
                    </Table.Td>
                    <Table.Td>{statement.dueDate}</Table.Td>
                    <Table.Td>
                      <Badge
                        color={getStatusColor(statement.status)}
                        variant="light"
                      >
                        {statement.status}
                      </Badge>
                    </Table.Td>
                    <Table.Td>
                      <Group gap="xs">
                        <Button
                          size="xs"
                          variant="subtle"
                          leftSection={<IconDownload size={14} />}
                        >
                          PDF
                        </Button>
                        {statement.status === 'Due' && (
                          <Button size="xs" onClick={openPaymentModal}>
                            Pay
                          </Button>
                        )}
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Paper>
        </Tabs.Panel>

        <Tabs.Panel value="history">
          <Paper shadow="xs" radius="md" withBorder>
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Date</Table.Th>
                  <Table.Th>Payment Method</Table.Th>
                  <Table.Th>Amount</Table.Th>
                  <Table.Th>Reference</Table.Th>
                  <Table.Th>Actions</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {paymentHistory.map((payment) => (
                  <Table.Tr key={payment.id}>
                    <Table.Td>{payment.date}</Table.Td>
                    <Table.Td>{payment.method}</Table.Td>
                    <Table.Td fw={500}>${payment.amount.toFixed(2)}</Table.Td>
                    <Table.Td>
                      <Text size="sm" c="dimmed">
                        {payment.reference}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Button
                        size="xs"
                        variant="subtle"
                        leftSection={<IconDownload size={14} />}
                      >
                        Receipt
                      </Button>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Paper>
        </Tabs.Panel>
      </Tabs>

      {/* Payment Modal */}
      <Modal
        opened={paymentModalOpened}
        onClose={closePaymentModal}
        title="Make a Payment"
        size="md"
      >
        <Stack gap="md">
          <NumberInput
            label="Payment Amount"
            value={paymentAmount}
            onChange={(val) => setPaymentAmount(val as number)}
            prefix="$"
            min={0}
            max={accountSummary.totalBalance}
            decimalScale={2}
          />

          <Divider label="Payment Method" labelPosition="center" />

          <Select
            label="Select Payment Method"
            placeholder="Choose a payment method"
            data={[
              { value: 'card-4242', label: 'Credit Card ****4242' },
              { value: 'card-1234', label: 'Credit Card ****1234' },
              { value: 'bank', label: 'Bank Account ****5678' },
              { value: 'new', label: '+ Add New Payment Method' },
            ]}
            defaultValue="card-4242"
          />

          <Group justify="flex-end" mt="md">
            <Button variant="default" onClick={closePaymentModal}>
              Cancel
            </Button>
            <Button onClick={handlePayment} leftSection={<IconCreditCard size={16} />}>
              Pay ${typeof paymentAmount === 'number' ? paymentAmount.toFixed(2) : '0.00'}
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Box>
  )
}

