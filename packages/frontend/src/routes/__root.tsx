import { createRootRouteWithContext, Outlet, useLocation } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { MantineProvider } from '@mantine/core'
import { Notifications } from '@mantine/notifications'
import type { QueryClient } from '@tanstack/react-query'
import { AppLayout } from '../components/AppLayout'
import { AuthProvider } from '../contexts/AuthContext'
import { NotificationProvider } from '../contexts/NotificationContext'
import { SearchSpotlight } from '../components/SearchSpotlight'

// Import Mantine styles
import '@mantine/core/styles.css'
import '@mantine/dates/styles.css'
import '@mantine/charts/styles.css'
import '@mantine/notifications/styles.css'
import '@mantine/code-highlight/styles.css'
import '@mantine/tiptap/styles.css'
import '@mantine/dropzone/styles.css'
import '@mantine/carousel/styles.css'
import '@mantine/spotlight/styles.css'
import '@mantine/nprogress/styles.css'

// Define the router context type
interface RouterContext {
  queryClient: QueryClient
}

// Routes that should not have the app layout
const noLayoutRoutes = ['/login']

const RootLayout = () => {
  const location = useLocation()
  const shouldShowLayout = !noLayoutRoutes.includes(location.pathname)

  return (
    <MantineProvider>
      <Notifications position="top-right" />
      <AuthProvider>
        <NotificationProvider>
          <SearchSpotlight />
          {shouldShowLayout ? (
            <AppLayout>
              <Outlet />
            </AppLayout>
          ) : (
            <Outlet />
          )}
        </NotificationProvider>
      </AuthProvider>
      <TanStackRouterDevtools />
    </MantineProvider>
  )
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
})
