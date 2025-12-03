import {
  AppShell,
  Burger,
  Group,
  TextInput,
  Menu,
  UnstyledButton,
  Text,
  NavLink,
  ScrollArea,
  Box,
  rem,
  Avatar,
  Stack,
  Divider,
  Center,
  ThemeIcon,
  Kbd,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { spotlight } from '@mantine/spotlight'
import { useAuth } from '../contexts/AuthContext'
import {
  IconSearch,
  IconMail,
  IconWorld,
  IconBell,
  IconUser,
  IconHome,
  IconCalendar,
  IconFileText,
  IconFirstAidKit,
  IconReceipt,
  IconUsers,
  IconMessage,
  IconChevronDown,
  IconChevronRight,
  IconUserCircle,
  IconHeart,
  IconId,
  IconSettings,
  IconShare,
  IconLink,
  IconLogout,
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
  IconCalendarPlus,
  IconUrgent,
  IconMapPin,
  IconWoman,
  IconMessageCircle,
  IconMessages,
} from '@tabler/icons-react'
import { Link, useLocation, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'

const navItems = [
  { icon: IconHome, label: 'Home', href: '/' },
  { icon: IconCalendar, label: 'Appointments', href: '/appointments' },
  {
    icon: IconFileText,
    label: 'Records',
    href: '/records',
    children: [
      { label: 'Manage Records Sharing', href: '/records/sharing', icon: IconShareOff },
      { label: 'Lab Results', href: '/records/lab-results', icon: IconTestPipe },
      { label: 'Diagnostic Results', href: '/records/diagnostic-results', icon: IconReportMedical },
      { label: 'Diagnostic Images', href: '/records/diagnostic-images', icon: IconPhoto },
      { label: 'Document Center', href: '/records/documents', icon: IconFolders },
      { label: 'Allergies', href: '/records/allergies', icon: IconAlertCircle },
      { label: 'Health Conditions', href: '/records/conditions', icon: IconHeartbeat },
      { label: 'Immunizations', href: '/records/immunizations', icon: IconVaccine },
      { label: 'Medications', href: '/records/medications', icon: IconPill },
      { label: 'Renew My Prescription', href: '/records/prescriptions', icon: IconPrescription },
      { label: 'Clinical Vitals', href: '/records/vitals', icon: IconActivityHeartbeat },
      { label: 'Procedures', href: '/records/procedures', icon: IconStethoscope },
    ],
  },
  {
    icon: IconFirstAidKit,
    label: 'Get Care',
    href: '/care',
    children: [
      { label: 'Schedule Appointment', href: '/appointments/schedule', icon: IconCalendarPlus },
      { label: 'Same-day Care', href: '/care/same-day', icon: IconUrgent },
      { label: 'Browse Locations', href: '/care/locations', icon: IconMapPin },
      { label: "Women's Health", href: '/care/womens-health', icon: IconWoman },
    ],
  },
  { icon: IconReceipt, label: 'Pay My Bill', href: '/billing' },
  { icon: IconUsers, label: 'Patient Resources', href: '/resources' },
  {
    icon: IconMessage,
    label: 'Messages',
    href: '/messages',
    children: [
      { label: 'Telehealth Messages', href: '/messages/telehealth', icon: IconMessageCircle },
      { label: 'Provider Messages', href: '/messages/provider', icon: IconMessages },
    ],
  },
]

interface AppLayoutProps {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const [opened, { toggle }] = useDisclosure()
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const toggleExpanded = (label: string) => {
    setExpandedItems((current) =>
      current.includes(label)
        ? current.filter((item) => item !== label)
        : [...current, label]
    )
  }

  // Get the parent nav item that owns this path (via children)
  const getOwningParent = (pathname: string) => {
    for (const navItem of navItems) {
      if (navItem.children) {
        for (const child of navItem.children) {
          if (pathname === child.href || pathname.startsWith(child.href + '/')) {
            return navItem.label
          }
        }
      }
    }
    return null
  }

  // Check if a nav item is active
  const isActive = (item: (typeof navItems)[number]) => {
    const pathname = location.pathname
    const owningParent = getOwningParent(pathname)
    
    // For items with children, check if any child matches
    if (item.children) {
      return item.children.some(
        (child) => pathname === child.href || pathname.startsWith(child.href + '/')
      )
    }
    
    // For items without children
    if (item.href === '/') return pathname === '/'
    
    // If another nav item owns this path via its children, this item is not active
    // (unless this IS that owning parent, but that's handled above since parents have children)
    if (owningParent !== null) {
      return false
    }
    
    // Standard matching for items without children
    return pathname.startsWith(item.href)
  }

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 250,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
      padding="md"
    >
      <AppShell.Header
        style={{
          backgroundColor: 'var(--mantine-color-blue-filled)',
          borderBottom: 'none',
        }}
      >
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
              color="white"
            />
            <Link to="/" style={{ textDecoration: 'none' }}>
              <Group gap="xs">
                <Box
                  style={{
                    width: 36,
                    height: 36,
                    backgroundColor: 'white',
                    borderRadius: 6,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text fw={700} size="lg" c="blue">
                    DS
                  </Text>
                </Box>
              </Group>
            </Link>
          </Group>

          <TextInput
            placeholder="Search... (⌘K)"
            leftSection={<IconSearch size={16} />}
            rightSection={
              <Kbd size="xs" style={{ fontSize: 10 }}>
                ⌘K
              </Kbd>
            }
            radius="xl"
            style={{ flex: 1, maxWidth: 500, cursor: 'pointer' }}
            styles={{
              input: {
                backgroundColor: 'white',
                cursor: 'pointer',
              },
            }}
            visibleFrom="sm"
            readOnly
            onClick={() => spotlight.open()}
          />

          <Group gap="xs" visibleFrom="md">
            <Menu shadow="md" width={220}>
              <Menu.Target>
                <UnstyledButton
                  style={{
                    color: 'white',
                    padding: '8px 12px',
                    borderRadius: 4,
                  }}
                >
                  <Group gap={6}>
                    <IconMail size={18} />
                    <Text size="sm">Messages</Text>
                    <IconChevronDown size={14} />
                  </Group>
                </UnstyledButton>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item component={Link} to="/messages/telehealth">
                  Telehealth Messages
                </Menu.Item>
                <Menu.Item component={Link} to="/messages/provider">
                  Provider Messages
                </Menu.Item>
                <Menu.Divider />
                <Menu.Item component={Link} to="/messages/compose">
                  Compose New
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>

            <Menu shadow="md" width={200}>
              <Menu.Target>
                <UnstyledButton
                  style={{
                    color: 'white',
                    padding: '8px 12px',
                    borderRadius: 4,
                  }}
                >
                  <Group gap={6}>
                    <IconWorld size={18} />
                    <Text size="sm">English</Text>
                    <IconChevronDown size={14} />
                  </Group>
                </UnstyledButton>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item>English</Menu.Item>
                <Menu.Item>Español</Menu.Item>
              </Menu.Dropdown>
            </Menu>

            <Menu
              shadow="xl"
              width={340}
              position="bottom-end"
              radius="lg"
              transitionProps={{ transition: 'pop-top-right', duration: 150 }}
            >
              <Menu.Target>
                <UnstyledButton
                  style={{
                    color: 'white',
                    padding: '8px 12px',
                    borderRadius: 4,
                  }}
                >
                  <Group gap={6}>
                    <IconBell size={18} />
                    <Text size="sm">Notifications</Text>
                    <IconChevronDown size={14} />
                  </Group>
                </UnstyledButton>
              </Menu.Target>
              <Menu.Dropdown p="xl">
                <Center>
                  <Stack align="center" gap="md">
                    {/* Bell Icon with decorative background */}
                    <Box
                      style={{
                        position: 'relative',
                        width: 140,
                        height: 140,
                      }}
                    >
                      {/* Green blob background */}
                      <Box
                        style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -50%)',
                          width: 100,
                          height: 100,
                          backgroundColor: 'var(--mantine-color-green-5)',
                          borderRadius: '60% 40% 50% 50%',
                        }}
                      />
                      {/* Light green accent */}
                      <Box
                        style={{
                          position: 'absolute',
                          top: 10,
                          right: 20,
                          width: 40,
                          height: 40,
                          backgroundColor: 'var(--mantine-color-green-2)',
                          borderRadius: '50%',
                          opacity: 0.8,
                        }}
                      />
                      {/* Bell icon */}
                      <Center
                        style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -50%)',
                        }}
                      >
                        <ThemeIcon
                          size={80}
                          radius="xl"
                          variant="transparent"
                          c="gray.4"
                        >
                          <IconBell size={64} stroke={1.5} />
                        </ThemeIcon>
                      </Center>
                      {/* Small circle accent */}
                      <Box
                        style={{
                          position: 'absolute',
                          top: 25,
                          right: 35,
                          width: 12,
                          height: 12,
                          backgroundColor: 'var(--mantine-color-indigo-3)',
                          borderRadius: '50%',
                        }}
                      />
                    </Box>

                    <Text fw={700} size="xl" ta="center">
                      Nothing to see here—Yet!
                    </Text>
                    <Text size="sm" c="dimmed" ta="center" maw={280}>
                      No notifications at the moment, but don't worry—we'll keep
                      you updated. When there's something important, you'll see
                      it here.
                    </Text>
                  </Stack>
                </Center>
              </Menu.Dropdown>
            </Menu>

            <Menu
              shadow="lg"
              width={260}
              position="bottom-end"
              radius="md"
              transitionProps={{ transition: 'pop-top-right', duration: 150 }}
            >
              <Menu.Target>
                <UnstyledButton
                  style={{
                    color: 'white',
                    padding: '8px 12px',
                    borderRadius: 4,
                  }}
                >
                  <Group gap={6}>
                    <IconUser size={18} />
                    <Text size="sm">My Account</Text>
                    <IconChevronDown size={14} />
                  </Group>
                </UnstyledButton>
              </Menu.Target>
              <Menu.Dropdown p={0}>
                {/* User Header */}
                <Box
                  p="md"
                  style={{
                    borderBottom: '1px solid #e9ecef',
                  }}
                >
                  <Group>
                    <Avatar
                      size={44}
                      radius="xl"
                      color="cyan"
                      variant="filled"
                    >
                      {user?.firstName?.[0]}{user?.lastName?.[0]}
                    </Avatar>
                    <Stack gap={0}>
                      <Text fw={600} size="md">
                        {user?.firstName} {user?.lastName?.[0]}.
                      </Text>
                      <Text size="xs" c="dimmed">
                        Patient ID: {user?.patientId}
                      </Text>
                    </Stack>
                  </Group>
                </Box>

                {/* Menu Items */}
                <Box py="xs">
                  <Menu.Item
                    leftSection={<IconUserCircle size={18} color="#666" />}
                    py="sm"
                    component={Link}
                    to="/account/information"
                  >
                    My Information
                  </Menu.Item>
                  <Menu.Item
                    leftSection={<IconHeart size={18} color="#666" />}
                    py="sm"
                    component={Link}
                    to="/account/preferences"
                  >
                    Care Preferences
                  </Menu.Item>
                  <Menu.Item
                    leftSection={<IconId size={18} color="#666" />}
                    py="sm"
                    component={Link}
                    to="/account/insurance"
                  >
                    Health Insurance Cards
                  </Menu.Item>
                  <Menu.Item
                    leftSection={<IconSettings size={18} color="#666" />}
                    py="sm"
                    component={Link}
                    to="/account/settings"
                  >
                    Settings
                  </Menu.Item>
                  <Menu.Item
                    leftSection={<IconShare size={18} color="#666" />}
                    py="sm"
                    component={Link}
                    to="/records/sharing"
                  >
                    Health Records Sharing
                  </Menu.Item>
                  <Menu.Item
                    leftSection={<IconLink size={18} color="#666" />}
                    py="sm"
                    component={Link}
                    to="/account/linked-accounts"
                  >
                    Linked Digital Accounts
                  </Menu.Item>
                </Box>

                <Divider />

                <Box py="xs">
                  <Menu.Item
                    leftSection={<IconLogout size={18} color="#c92a2a" />}
                    onClick={() => {
                      logout()
                      window.location.href = '/login'
                    }}
                    py="sm"
                    c="red.7"
                  >
                    Log Out
                  </Menu.Item>
                </Box>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md" style={{ backgroundColor: '#f8f9fa' }}>
        <AppShell.Section grow component={ScrollArea}>
          {navItems.map((item) => {
            const hasChildren = item.children && item.children.length > 0
            const isExpanded = expandedItems.includes(item.label)
            const active = isActive(item)

            if (hasChildren) {
              return (
                <Box key={item.label}>
                  <NavLink
                    label={item.label}
                    leftSection={
                      <item.icon
                        size={20}
                        color={
                          active
                            ? 'white'
                            : 'var(--mantine-color-blue-filled)'
                        }
                      />
                    }
                    rightSection={
                      isExpanded ? (
                        <IconChevronDown size={14} />
                      ) : (
                        <IconChevronRight size={14} />
                      )
                    }
                    onClick={() => toggleExpanded(item.label)}
                    active={active}
                    variant="filled"
                    styles={{
                      root: {
                        borderRadius: rem(8),
                        marginBottom: rem(4),
                      },
                      label: {
                        fontWeight: active ? 600 : 400,
                      },
                    }}
                  />
                  {isExpanded && (
                    <Box ml="md" mt={4}>
                      {item.children!.map((child) => {
                        const childActive = location.pathname === child.href
                        const ChildIcon = 'icon' in child ? child.icon : null
                        return (
                          <NavLink
                            key={child.href}
                            component={Link}
                            to={child.href}
                            label={child.label}
                            leftSection={
                              ChildIcon ? (
                                <ChildIcon
                                  size={18}
                                  color={
                                    childActive
                                      ? 'white'
                                      : 'var(--mantine-color-blue-filled)'
                                  }
                                />
                              ) : null
                            }
                            active={childActive}
                            variant="filled"
                            styles={{
                              root: {
                                borderRadius: rem(6),
                                marginBottom: rem(2),
                              },
                              label: {
                                fontSize: rem(13),
                              },
                            }}
                          />
                        )
                      })}
                    </Box>
                  )}
                </Box>
              )
            }

            return (
              <NavLink
                key={item.label}
                label={item.label}
                leftSection={
                  <item.icon
                    size={20}
                    color={
                      active ? 'white' : 'var(--mantine-color-blue-filled)'
                    }
                  />
                }
                active={active}
                variant="filled"
                onClick={() => navigate({ to: item.href })}
                styles={{
                  root: {
                    borderRadius: rem(8),
                    marginBottom: rem(4),
                    cursor: 'pointer',
                  },
                  label: {
                    fontWeight: active ? 600 : 400,
                  },
                }}
              />
            )
          })}
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main style={{ backgroundColor: '#ffffff' }}>
        {children}
      </AppShell.Main>
    </AppShell>
  )
}

