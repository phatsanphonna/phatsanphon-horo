import { CheckIcon, ArrowLeftIcon } from "lucide-react"
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { useForm } from '@tanstack/react-form'
import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { getServerThaiCalendarBySolarTime } from '@/lib/calendar.functions'
import SevenNumberChart from './-seven-number-chart'
import { useServerFn } from '@tanstack/react-start'
import { toast } from 'sonner'
import { Spinner } from '@/components/ui/spinner'

import { Skeleton } from '@/components/ui/skeleton'
import { useEffect } from 'react'
import { BirthDataForm, BirthDataFormSkeleton } from '@/components/react/BirthDataForm'
import SevenNumberPrediction from './-seven-number-prediction'

import { cn } from '@/lib/utils'

const formSchema = z.object({
  name: z.string(),
  day: z.number().min(1).max(31),
  month: z.number().min(1).max(12),
  year: z.number(),
  timeHour: z.number().min(0).max(23),
  timeMinute: z.number().min(0).max(59),
  sex: z.enum(['M', 'F'])
}).refine((data) => {
  const maxDays = new Date(data.year, data.month, 0).getDate()
  return data.day <= maxDays
}, {
  message: "วันที่ไม่ถูกต้องสำหรับเดือนนี้",
  path: ["day"]
})


export const Route = createFileRoute('/seven-number/')({
  component: RouteComponent,
})

function RouteComponent() {
  const getThaiCalendar = useServerFn(getServerThaiCalendarBySolarTime)

  const [calendarData, setCalendarData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [loadingStep, setLoadingStep] = useState(0) // 0: Idle, 1: Step 1, 2: Step 2, 3: Success
  const [isMounted, setIsMounted] = useState(false)

  const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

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
      setLoadingStep(1)

      const step1Delay = Math.floor(Math.random() * (800 - 400 + 1) + 400)
      const step2Delay = Math.floor(Math.random() * (1200 - 600 + 1) + 600)

      try {
        // Step 1: Simulate Calendar Calculation
        await wait(step1Delay)
        setLoadingStep(2)

        // Step 2: Fetch actual data + Simulate Chart setup
        const resultPromise = getThaiCalendar({
          data: {
            date: value.day,
            month: value.month,
            year: value.year,
            timeHour: value.timeHour,
            timeMinute: value.timeMinute
          }
        })

        await wait(step2Delay)
        const result = await resultPromise

        if (result && 'error' in result) {
          setLoadingStep(0)
          return toast.error(result.error)
        }

        setLoadingStep(3)
        await wait(200) // Small breather
        setCalendarData(result)
      } catch (error) {
        console.error(error)
        toast.error('เกิดข้อผิดพลาดในการดึงข้อมูลปฏิทิน')
        setLoadingStep(0)
      } finally {
        setIsLoading(false)
        setLoadingStep(0)
      }
    }
  })

  return (
    <div className="flex flex-col items-center gap-8 py-10 w-full">
      <div className='w-full'>
        <h1 className='text-left font-bold text-3xl md:text-4xl text-balance text-primary w-full'>ดูดวงเลขเจ็ดตัวเก้าฐาน</h1>
        {/* <p className="text-left text-muted-foreground">ผู้จัดทำได้</p> */}
      </div>
      {!calendarData && (
        <Card className='w-full max-w-xl self-start md:overflow-visible md:rounded-none md:bg-transparent md:py-0 md:ring-0'>
          <CardHeader className='md:px-0'>
            <CardTitle>กรอกข้อมูลวันเดือนปีเกิด</CardTitle>
            <CardDescription>
              เบราว์เซอร์จะจำวันเวลาเกิดไว้ให้ และจะบันทึกลงบัญชีของคุณเมื่อกดบันทึกเท่านั้น
            </CardDescription>
          </CardHeader>
          <CardContent className="md:px-0">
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
                  selector={(state: any) => [state.canSubmit]}
                  children={([canSubmit]: any) => (
                    <div className="flex flex-col gap-4">
                      <Dialog open={isLoading}>
                        <DialogContent showCloseButton={false} aria-describedby={undefined}>
                          <DialogTitle>กำลังทำนายดวงชะตา</DialogTitle>
                          <div className="space-y-3" role="status">
                          <div className="flex items-center gap-3">
                            {loadingStep === 1 ? (
                              <Spinner className="size-5 text-primary" />
                            ) : (
                              <CheckIcon className="size-5 text-primary font-bold" />
                            )}
                            <span className={cn(
                              "text-sm",
                              loadingStep === 1 ? "text-foreground font-medium" : "text-muted-foreground"
                            )}>
                              กำลังคำนวณวันเดือนปีเกิดและปฏิทินจันทรคติ
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            {loadingStep < 2 ? (
                              <div className="size-5 rounded-full border-2 border-muted" />
                            ) : loadingStep === 2 ? (
                              <Spinner className="size-5 text-primary" />
                            ) : (
                              <CheckIcon className="size-5 text-primary font-bold" />
                            )}
                            <span className={cn(
                              "text-sm transition-all duration-300",
                              loadingStep === 2 ? "text-foreground font-medium" : "text-muted-foreground",
                              loadingStep < 2 && "text-muted-foreground/50"
                            )}>
                              กำลังวิเคราะห์พื้นดวงและเขียนดวงเลขเจ็ดตัวเก้าฐาน
                            </span>
                          </div>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <Button
                        type="submit"
                        disabled={!canSubmit || isLoading}
                        className={cn("w-fit px-8", isLoading && "opacity-50 pointer-events-none")}
                        size='lg'
                      >
                        {isLoading && <Spinner />} ทำนายดวงชะตา
                      </Button>
                    </div>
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
              <ArrowLeftIcon /> ย้อนกลับ
            </Button>
          </div>
          <SevenNumberChart
            data={calendarData}
            name={form.state.values.name}
            sex={form.state.values.sex}
          />
          <SevenNumberPrediction matrix={calendarData.matrix || []} />
        </>
      )}
    </div>
  )
}
