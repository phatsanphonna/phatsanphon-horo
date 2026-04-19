import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/horary/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <div className='flex justify-center'>
        <span className='text-center font-bold text-4xl'>จับยาม</span>
      </div>
    </>
  )
}
