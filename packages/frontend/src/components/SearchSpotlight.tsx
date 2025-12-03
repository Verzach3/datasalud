import { Spotlight, spotlight } from '@mantine/spotlight'
import { useNavigate } from '@tanstack/react-router'
import {
  IconSearch,
  IconHome,
  IconCalendar,
  IconFileText,
  IconFirstAidKit,
  IconReceipt,
  IconMessage,
  IconUser,
  IconStethoscope,
  IconPill,
  IconTestPipe,
  IconHeartbeat,
  IconSettings,
} from '@tabler/icons-react'
import { Text, Group, ThemeIcon } from '@mantine/core'

const actions = [
  // Main Navigation
  {
    id: 'home',
    label: 'Home',
    description: 'Go to dashboard',
    icon: <IconHome size={18} />,
    href: '/',
    group: 'Navigation',
  },
  {
    id: 'appointments',
    label: 'Appointments',
    description: 'View and manage appointments',
    icon: <IconCalendar size={18} />,
    href: '/appointments',
    group: 'Navigation',
  },
  {
    id: 'records',
    label: 'Health Records',
    description: 'Access your medical records',
    icon: <IconFileText size={18} />,
    href: '/records',
    group: 'Navigation',
  },
  {
    id: 'messages',
    label: 'Messages',
    description: 'View your messages',
    icon: <IconMessage size={18} />,
    href: '/messages',
    group: 'Navigation',
  },
  {
    id: 'billing',
    label: 'Pay My Bill',
    description: 'View and pay bills',
    icon: <IconReceipt size={18} />,
    href: '/billing',
    group: 'Navigation',
  },

  // Quick Actions
  {
    id: 'schedule',
    label: 'Schedule Appointment',
    description: 'Book a new appointment',
    icon: <IconCalendar size={18} />,
    href: '/appointments/schedule',
    group: 'Quick Actions',
  },
  {
    id: 'compose',
    label: 'Send Message',
    description: 'Send a message to your provider',
    icon: <IconMessage size={18} />,
    href: '/messages/compose',
    group: 'Quick Actions',
  },
  {
    id: 'refill',
    label: 'Refill Prescription',
    description: 'Request a prescription refill',
    icon: <IconPill size={18} />,
    href: '/records/prescriptions',
    group: 'Quick Actions',
  },

  // Health Records
  {
    id: 'lab-results',
    label: 'Lab Results',
    description: 'View laboratory test results',
    icon: <IconTestPipe size={18} />,
    href: '/records/lab-results',
    group: 'Health Records',
  },
  {
    id: 'medications',
    label: 'Medications',
    description: 'View current medications',
    icon: <IconPill size={18} />,
    href: '/records/medications',
    group: 'Health Records',
  },
  {
    id: 'vitals',
    label: 'Clinical Vitals',
    description: 'View your vital measurements',
    icon: <IconHeartbeat size={18} />,
    href: '/records/vitals',
    group: 'Health Records',
  },

  // Get Care
  {
    id: 'same-day',
    label: 'Same-Day Care',
    description: 'Find urgent care options',
    icon: <IconFirstAidKit size={18} />,
    href: '/care/same-day',
    group: 'Get Care',
  },
  {
    id: 'locations',
    label: 'Find a Location',
    description: 'Browse DataSalud locations',
    icon: <IconStethoscope size={18} />,
    href: '/care/locations',
    group: 'Get Care',
  },

  // Account
  {
    id: 'account',
    label: 'My Account',
    description: 'View account settings',
    icon: <IconUser size={18} />,
    href: '/account',
    group: 'Account',
  },
  {
    id: 'settings',
    label: 'Settings',
    description: 'Manage your settings',
    icon: <IconSettings size={18} />,
    href: '/account/settings',
    group: 'Account',
  },
]

export function SearchSpotlight() {
  const navigate = useNavigate()

  const items = actions.map((action) => (
    <Spotlight.Action
      key={action.id}
      onClick={() => navigate({ to: action.href })}
      highlightQuery
    >
      <Group wrap="nowrap" w="100%">
        <ThemeIcon variant="light" size="lg" radius="md">
          {action.icon}
        </ThemeIcon>
        <div style={{ flex: 1 }}>
          <Text size="sm" fw={500}>
            {action.label}
          </Text>
          <Text size="xs" c="dimmed">
            {action.description}
          </Text>
        </div>
      </Group>
    </Spotlight.Action>
  ))

  return (
    <Spotlight.Root
      query=""
      shortcut={['mod + K', '/']}
      scrollable
      maxHeight={450}
    >
      <Spotlight.Search
        placeholder="Search..."
        leftSection={<IconSearch size={20} />}
      />
      <Spotlight.ActionsList>
        {actions.length > 0 ? (
          <>
            <Spotlight.ActionsGroup label="Navigation">
              {items.filter((_, i) => actions[i].group === 'Navigation')}
            </Spotlight.ActionsGroup>
            <Spotlight.ActionsGroup label="Quick Actions">
              {items.filter((_, i) => actions[i].group === 'Quick Actions')}
            </Spotlight.ActionsGroup>
            <Spotlight.ActionsGroup label="Health Records">
              {items.filter((_, i) => actions[i].group === 'Health Records')}
            </Spotlight.ActionsGroup>
            <Spotlight.ActionsGroup label="Get Care">
              {items.filter((_, i) => actions[i].group === 'Get Care')}
            </Spotlight.ActionsGroup>
            <Spotlight.ActionsGroup label="Account">
              {items.filter((_, i) => actions[i].group === 'Account')}
            </Spotlight.ActionsGroup>
          </>
        ) : (
          <Spotlight.Empty>No results found...</Spotlight.Empty>
        )}
      </Spotlight.ActionsList>
    </Spotlight.Root>
  )
}

export { spotlight }

