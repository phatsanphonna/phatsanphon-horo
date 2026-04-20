import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/seven-number/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <span className='text-center font-bold text-4xl'>เลขเจ็ดตัวเก้าฐาน</span>

      
    </>
  )
}
