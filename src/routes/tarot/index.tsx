import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tarot/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/tarot/"!</div>
}
