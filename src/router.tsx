import { createRouter, createRootRoute, createRoute, Outlet } from '@tanstack/react-router'
import { QuizConfigProvider } from './pages/quiz/QuizConfigProvider'
import { QuizPage } from './pages/quiz'
import { ResultsPage } from './pages/results'

// Root route component
const RootComponent = () => (
  <QuizConfigProvider>
    <Outlet />
  </QuizConfigProvider>
)

const rootRoute = createRootRoute({
  component: RootComponent,
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: QuizPage,
})

const resultsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/results',
  component: ResultsPage,
})

const routeTree = rootRoute.addChildren([indexRoute, resultsRoute])

export const router = createRouter({
  routeTree,
  context: {},
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0,
})