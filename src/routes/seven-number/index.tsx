import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { useForm } from '@tanstack/react-form'
import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getServerThaiCalendarBySolarTime } from '@/lib/functions/calendar'
import SevenNumberChart from './-seven-number-chart'
import { useServerFn } from '@tanstack/react-start'
import { toast } from 'sonner'
import { Spinner } from '@/components/ui/spinner'
import { RiArrowLeftLine } from '@remixicon/react'
import { Skeleton } from '@/components/ui/skeleton'
import { useEffect } from 'react'
import { BirthDataForm, BirthDataFormSkeleton } from '@/components/react/BirthDataForm'
import SevenNumberPrediction from './-seven-number-prediction'

const formSchema = z.object({
  name: z.string(),
  day: z.number().min(1).max(31),
  month: z.number().min(1).max(12),
  year: z.number(),
  timeHour: z.number().min(0).max(23),
  timeMinute: z.number().min(0).max(59),
  sex: z.enum(['M', 'F'])
})


export const Route = createFileRoute('/seven-number/')({
  component: RouteComponent,
})

function RouteComponent() {
  const getThaiCalendar = useServerFn(getServerThaiCalendarBySolarTime)

  const [calendarData, setCalendarData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const clearCalendarData = () => setCalendarData(null)

  // Get saved data for default values (client-side only)
  const savedData = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('seven-number-form-data') || 'null') : null

  const form = useForm({
    defaultValues: {
      name: "",
      day: savedData?.day ?? new Date().getDate(),
      month: savedData?.month ?? new Date().getMonth() + 1,
      year: savedData?.year ?? new Date().getFullYear(),
      timeHour: savedData?.timeHour ?? new Date().getHours(),
      timeMinute: savedData?.timeMinute ?? new Date().getMinutes(),
      sex: (savedData?.sex as 'M' | 'F') ?? 'M'
    },
    validators: {
      onSubmit: formSchema
    },
    onSubmit: async ({ value }) => {
      // Save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('seven-number-form-data', JSON.stringify({ ...value, name: undefined }))
      }

      setIsLoading(true)
      try {
        const result = await getThaiCalendar({
          data: {
            date: value.day,
            month: value.month,
            year: value.year,
            timeHour: value.timeHour,
            timeMinute: value.timeMinute
          }
        })

        console.log(result)

        if (result && 'error' in result) {
          return toast.error(result.error)
        }

        setCalendarData(result)
      } catch (error) {
        console.error(error)
        toast.error('เกิดข้อผิดพลาดในการดึงข้อมูลปฏิทิน')
      } finally {
        setIsLoading(false)
      }
    }
  })

  return (
    <div className="flex flex-col items-center gap-8 py-10 px-4 max-w-4xl mx-auto w-full">
      <h1 className='text-left font-bold text-4xl text-primary w-full'>เลขเจ็ดตัวเก้าฐาน</h1>
      {!calendarData && (
        <Card className='w-full'>
          <CardHeader>
            <CardTitle>กรอกข้อมูลวันเดือนปีเกิด</CardTitle>
            <CardDescription>
              ข้อมูลของคุณถูกจัดเก็บไว้อย่างปลอดภัยในเบราว์เซอร์ส่วนบุคคล โดยไม่มีการบันทึกข้อมูลลงในฐานข้อมูล
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!isMounted ? (
              <div className="flex flex-col gap-6">
                <BirthDataFormSkeleton />
                <Skeleton className="h-10 w-32 mt-6" />
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  form.handleSubmit()
                }}
                className="space-y-6"
              >
                <BirthDataForm form={form} />

                <form.Subscribe
                  selector={(state) => [state.canSubmit]}
                  children={([canSubmit]) => (
                    <Button type="submit" disabled={!canSubmit || isLoading} className="w-fit px-8" size='lg'>
                      {isLoading && <Spinner />} คำนวณดวงชะตา
                    </Button>
                  )}
                />
              </form>
            )}
          </CardContent>
        </Card>
      )}

      {calendarData && (
        <>
          <div className='flex justify-start w-full'>
            <Button onClick={clearCalendarData} variant='ghost'>
              <RiArrowLeftLine /> ย้อนกลับ
            </Button>
          </div>
          <SevenNumberChart
            data={calendarData}
            name={form.state.values.name}
            sex={form.state.values.sex}
          />
          <SevenNumberPrediction />
        </>
      )}
    </div>
  )
}
