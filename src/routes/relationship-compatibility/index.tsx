import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/relationship-compatibility/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/relationship-compatibility/"!</div>
}
