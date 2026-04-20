import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { useForm } from '@tanstack/react-form'
import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { getServerThaiCalendarBySolarTime } from '@/lib/functions/calendar'
import SevenNumberChart from './-seven-number-chart'
import { useServerFn } from '@tanstack/react-start'
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from '@/components/ui/combobox'
import { toast } from 'sonner'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'
import { RiArrowLeftLine } from '@remixicon/react'

const formSchema = z.object({
  name: z.string(),
  day: z.number().min(1).max(31),
  month: z.number().min(1).max(12),
  year: z.number(),
  timeHour: z.number().min(0).max(23),
  timeMinute: z.number().min(0).max(59),
  sex: z.enum(['M', 'F'])
})

const DAYS = Array.from({ length: 31 }, (_, i) => ({
  value: i + 1,
  label: (i + 1).toString().padStart(2, '0')
}))

const MONTHS = [
  { value: 1, label: '1 - มกราคม' },
  { value: 2, label: '2 - กุมภาพันธ์' },
  { value: 3, label: '3 - มีนาคม' },
  { value: 4, label: '4 - เมษายน' },
  { value: 5, label: '5 - พฤษภาคม' },
  { value: 6, label: '6 - มิถุนายน' },
  { value: 7, label: '7 - กรกฎาคม' },
  { value: 8, label: '8 - สิงหาคม' },
  { value: 9, label: '9 - กันยายน' },
  { value: 10, label: '10 - ตุลาคม' },
  { value: 11, label: '11 - พฤศจิกายน' },
  { value: 12, label: '12 - ธันวาคม' },
]

const YEARS = Array.from({ length: 2097 - 1917 + 1 }, (_, i) => {
  const ad = 1917 + i
  const be = ad + 543
  return {
    value: ad,
    label: `${be} (${ad})`
  }
}).reverse() // Most recent first

const HOURS = Array.from({ length: 24 }, (_, i) => ({
  value: i,
  label: i.toString().padStart(2, '0')
}))

const MINUTES = Array.from({ length: 60 }, (_, i) => ({
  value: i,
  label: i.toString().padStart(2, '0')
}))

export const Route = createFileRoute('/seven-number/')({
  component: RouteComponent,
})

function RouteComponent() {
  const getThaiCalendar = useServerFn(getServerThaiCalendarBySolarTime)

  const [calendarData, setCalendarData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)

  const clearCalendarData = () => setCalendarData(null)

  const form = useForm({
    defaultValues: {
      name: "",
      day: new Date().getDate(),
      month: new Date().getMonth() + 1,
      year: new Date().getFullYear(),
      timeHour: new Date().getHours(),
      timeMinute: new Date().getMinutes(),
      sex: 'M' as 'M' | 'F'
    },
    validators: {
      onSubmit: formSchema
    },
    onSubmit: async ({ value }) => {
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
        <Card>
          <CardHeader>
            <CardTitle>กรอกข้อมูลวันเดือนปีเกิด</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                e.stopPropagation()
                form.handleSubmit()
              }}
              className="space-y-6"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="grid gap-2 col-span-2 md:col-span-4">
                  <form.Field
                    name="name"
                    children={(field) => (
                      <>
                        <Label htmlFor={field.name}>ชื่อ-นามสกุล (ถ้ามี)</Label>
                        <Input
                          id={field.name}
                          name={field.name}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) => field.handleChange(e.target.value)}
                        />
                      </>
                    )}
                  />
                </div>

                <div className="grid gap-2">
                  <form.Field
                    name="day"
                    children={(field) => (
                      <>
                        <Label>วันที่</Label>
                        <Combobox
                          value={field.state.value}
                          onValueChange={(val) => field.handleChange(val as number)}
                        >
                          <ComboboxInput placeholder="วันที่" />
                          <ComboboxContent>
                            <ComboboxList>
                              {DAYS.map((d) => (
                                <ComboboxItem key={d.value} value={d.value}>
                                  {d.label}
                                </ComboboxItem>
                              ))}
                            </ComboboxList>
                          </ComboboxContent>
                        </Combobox>
                      </>
                    )}
                  />
                </div>

                <div className="grid gap-2">
                  <form.Field
                    name="month"
                    children={(field) => (
                      <>
                        <Label>เดือน</Label>
                        <Combobox
                          value={field.state.value}
                          onValueChange={(val) => field.handleChange(val as number)}
                        >
                          <ComboboxInput placeholder="เดือน" />
                          <ComboboxContent>
                            <ComboboxList>
                              {MONTHS.map((m) => (
                                <ComboboxItem key={m.value} value={m.value}>
                                  {m.label}
                                </ComboboxItem>
                              ))}
                            </ComboboxList>
                          </ComboboxContent>
                        </Combobox>
                      </>
                    )}
                  />
                </div>

                <div className="grid gap-2">
                  <form.Field
                    name="year"
                    children={(field) => (
                      <>
                        <Label>ปี พ.ศ. (ค.ศ.)</Label>
                        <Combobox
                          value={field.state.value}
                          onValueChange={(val) => field.handleChange(val as number)}
                        >
                          <ComboboxInput placeholder="ปี" />
                          <ComboboxContent>
                            <ComboboxList>
                              {YEARS.map((y) => (
                                <ComboboxItem key={y.value} value={y.value}>
                                  {y.label}
                                </ComboboxItem>
                              ))}
                              <ComboboxEmpty>ไม่พบข้อมูล</ComboboxEmpty>
                            </ComboboxList>
                          </ComboboxContent>
                        </Combobox>
                      </>
                    )}
                  />
                </div>

                <div className="grid gap-2">
                  <form.Field
                    name="sex"
                    children={(field) => (
                      <>
                        <Label htmlFor={field.name}>เพศ</Label>
                        <Select
                          value={field.state.value}
                          onValueChange={(val) => field.handleChange(val as 'M' | 'F')}
                        >
                          <SelectTrigger id={field.name}>
                            <SelectValue placeholder="เลือกเพศ" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="M">ชาย</SelectItem>
                            <SelectItem value="F">หญิง</SelectItem>
                          </SelectContent>
                        </Select>
                      </>
                    )}
                  />
                </div>

                <div className="grid gap-2 col-span-2">
                  <form.Field
                    name="timeHour"
                    children={(field) => (
                      <>
                        <Label>เวลาเกิด (ชั่วโมง)</Label>
                        <Combobox
                          value={field.state.value}
                          onValueChange={(val) => field.handleChange(val as number)}
                        >
                          <ComboboxInput
                            placeholder="ชม."
                            aria-label="ชั่วโมง"
                          />
                          <ComboboxContent>
                            <ComboboxList>
                              {HOURS.map((hour) => (
                                <ComboboxItem key={hour.value} value={hour.value}>
                                  {hour.label}
                                </ComboboxItem>
                              ))}
                            </ComboboxList>
                          </ComboboxContent>
                        </Combobox>
                      </>
                    )}
                  />
                </div>

                <div className="grid gap-2 col-span-2">
                  <form.Field
                    name="timeMinute"
                    children={(field) => (
                      <>
                        <Label>เวลาเกิด (นาที)</Label>
                        <Combobox
                          value={field.state.value}
                          onValueChange={(val) => field.handleChange(val as number)}
                        >
                          <ComboboxInput
                            placeholder="นาที"
                            aria-label="นาที"
                          />
                          <ComboboxContent>
                            <ComboboxList>
                              {MINUTES.map((min) => (
                                <ComboboxItem key={min.value} value={min.value}>
                                  {min.label}
                                </ComboboxItem>
                              ))}
                            </ComboboxList>
                          </ComboboxContent>
                        </Combobox>
                      </>
                    )}
                  />
                </div>
              </div>

              <form.Subscribe
                selector={(state) => [state.canSubmit]}
                children={([canSubmit]) => (
                  <Button type="submit" disabled={!canSubmit || isLoading} className="w-full" size='lg'>
                    {isLoading && <Spinner />} คำนวณดวงชะตา
                  </Button>
                )}
              />
            </form>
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

        </>
      )}
    </div>
  )
}
