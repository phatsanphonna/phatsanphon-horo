import { useEffect } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { VirtualSelect } from "@/components/react/VirtualSelect";
import { authClient } from "@/lib/auth-client";
import { listSavedBirthDates } from "@/lib/functions/date-of-birth";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { RiUserSharedLine, RiCake2Line, RiNumbersLine, RiQuestionLine } from "@remixicon/react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export const DAYS = Array.from({ length: 31 }, (_, i) => ({
  value: i + 1,
  label: (i + 1).toString().padStart(2, '0')
}))

export const getDaysInMonth = (month: number, year: number) => {
  return new Date(year, month, 0).getDate();
}

export const MONTHS = [
  { value: 1, label: 'มกราคม' },
  { value: 2, label: 'กุมภาพันธ์' },
  { value: 3, label: 'มีนาคม' },
  { value: 4, label: 'เมษายน' },
  { value: 5, label: 'พฤษภาคม' },
  { value: 6, label: 'มิถุนายน' },
  { value: 7, label: 'กรกฎาคม' },
  { value: 8, label: 'สิงหาคม' },
  { value: 9, label: 'กันยายน' },
  { value: 10, label: 'ตุลาคม' },
  { value: 11, label: 'พฤศจิกายน' },
  { value: 12, label: 'ธันวาคม' },
]

export const YEARS = Array.from({ length: 2097 - 1917 + 1 }, (_, i) => {
  const ad = 1917 + i
  const be = ad + 543
  return {
    value: ad,
    label: `${be} (${ad})`
  }
}).reverse()

export const HOURS = Array.from({ length: 24 }, (_, i) => ({
  value: i,
  label: i.toString().padStart(2, '0')
}))

export const MINUTES = Array.from({ length: 60 }, (_, i) => ({
  value: i,
  label: i.toString().padStart(2, '0')
}))

interface BirthDataFormProps {
  form: any;
  showName?: boolean;
  showSex?: boolean;
}

export function BirthDataForm({ form, showName = true, showSex = true }: BirthDataFormProps) {
  return (
    <form.Subscribe
      selector={(state: any) => [state.values.day, state.values.month, state.values.year]}
      children={([selectedDay, selectedMonth, selectedYear]: any) => {
        const maxDays = getDaysInMonth(selectedMonth, selectedYear)
        const availableDays = DAYS.slice(0, maxDays)

        return (
          <BirthDataFormInner
            form={form}
            selectedDay={selectedDay}
            selectedMonth={selectedMonth}
            selectedYear={selectedYear}
            maxDays={maxDays}
            availableDays={availableDays}
            showName={showName}
            showSex={showSex}
          />
        )
      }}
    />
  );
}

function BirthDataFormInner({
  form,
  selectedDay,
  selectedMonth,
  selectedYear,
  maxDays,
  availableDays,
  showName,
  showSex
}: any) {
  const { data: session } = authClient.useSession()
  const listSavedBirthDatesFn = useServerFn(listSavedBirthDates)

  const { data: savedDates } = useQuery({
    queryKey: ['saved-birth-dates'],
    queryFn: () => listSavedBirthDatesFn(),
    enabled: !!session
  })

  // Auto-adjust day if it exceeds the max days of the new month/year
  useEffect(() => {
    if (selectedDay > maxDays) {
      form.setFieldValue('day', maxDays)
    }
  }, [selectedMonth, selectedYear, maxDays, selectedDay, form])

  return (
    <div className="flex flex-col gap-6">
      {/* Saved Profiles Quick Select */}
      {session && savedDates && savedDates.length > 0 && (
        <div className="flex flex-col gap-2 p-3 rounded-lg bg-primary/5 border border-primary/10">
          <div className="flex items-center gap-2 mb-1">
            <RiUserSharedLine className="size-4 text-primary" />
            <Label className="text-xs font-semibold text-primary uppercase tracking-wider">เลือกจากที่บันทึกไว้</Label>
          </div>
          <Select onValueChange={(id) => {
            const selected = savedDates.find(d => d.id === id)
            if (selected) {
              form.setFieldValue('name', selected.name)
              form.setFieldValue('day', selected.day)
              form.setFieldValue('month', selected.month)
              form.setFieldValue('year', selected.year)
            }
          }}>
            <SelectTrigger className="bg-background">
              <SelectValue placeholder="เลือกรายชื่อที่บันทึกไว้..." />
            </SelectTrigger>
            <SelectContent>
              {savedDates.map((d) => (
                <SelectItem key={d.id} value={d.id}>
                  {d.name} ({d.day}/{d.month}/{d.year + 543})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Line 1: Name */}
      {showName && (
        <div className="flex flex-col gap-2 max-w-md">
          <form.Field
            name="name"
            children={(field: any) => (
              <>
                <Label htmlFor={field.name}>ชื่อเจ้าชะตา (ถ้ามี)</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  placeholder="ชื่อเจ้าชะตา"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </>
            )}
          />
        </div>
      )}

      {/* Line 2: Sex */}
      {showSex && (
        <div className="flex flex-col gap-2">
          <form.Field
            name="sex"
            children={(field: any) => (
              <>
                <Label htmlFor={field.name}>เพศ</Label>
                <Select
                  value={field.state.value}
                  onValueChange={(val) => field.handleChange(val as 'M' | 'F')}
                >
                  <SelectTrigger id={field.name} className="w-32">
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
      )}

      {/* Line 3: Date of Birth */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <Label>วัน/เดือน/ปีเกิด</Label>
          <Button
            type="button"
            variant="link"
            size="sm"
            onClick={() => {
              const now = new Date()
              form.setFieldValue('day', now.getDate())
              form.setFieldValue('month', now.getMonth() + 1)
              form.setFieldValue('year', now.getFullYear())
              form.setFieldValue('timeHour', now.getHours())
              form.setFieldValue('timeMinute', now.getMinutes())
            }}
            className="h-auto p-0 text-xs"
          >
            ใช้วันที่เป็นปัจจุบัน
          </Button>
        </div>
        <div className="flex flex-wrap gap-1">
          <form.Field
            name="day"
            children={(field: any) => (
              <VirtualSelect
                options={availableDays}
                value={field.state.value}
                onValueChange={(val) => field.handleChange(val)}
                placeholder="วันที่"
                className="w-20"
                aria-label="วันที่"
              />
            )}
          />

          <form.Field
            name="month"
            children={(field: any) => (
              <VirtualSelect
                options={MONTHS}
                value={field.state.value}
                onValueChange={(val) => field.handleChange(val)}
                placeholder="เดือน"
                className="w-44"
                aria-label="เดือน"
              />
            )}
          />

          <form.Field
            name="year"
            children={(field: any) => (
              <VirtualSelect
                options={YEARS}
                value={field.state.value}
                onValueChange={(val) => field.handleChange(val)}
                placeholder="ปี"
                className="w-36"
                aria-label="ปี"
              />
            )}
          />
        </div>
      </div>

      {/* Line 4: Birth Time */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <Label>เวลาที่เกิด</Label>
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="link"
              size="sm"
              onClick={() => {
                form.setFieldValue('timeHour', 7)
                form.setFieldValue('timeMinute', 0)
              }}
              className="h-auto p-0 text-xs"
            >
              จำเวลาเกิดไม่ได้
            </Button>
            <Tooltip>
              <TooltipTrigger asChild>
                <RiQuestionLine className="w-3.5 h-3.5 text-muted-foreground/60 cursor-help" />
              </TooltipTrigger>
              <TooltipContent side="top">
                หากไม่ทราบเวลาเกิด ระบบจะใช้เวลามาตรฐานคือ 07:00 น. ซึ่งผลการทำนายอาจมีความคลาดเคลื่อนจากเวลาเกิดจริงได้
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1">
          <form.Field
            name="timeHour"
            children={(field: any) => (
              <VirtualSelect
                options={HOURS}
                value={field.state.value}
                onValueChange={(val) => field.handleChange(val)}
                placeholder="ชม."
                className="w-24"
                aria-label="ชั่วโมง"
              />
            )}
          />
          <span className="text-muted-foreground">:</span>
          <form.Field
            name="timeMinute"
            children={(field: any) => (
              <VirtualSelect
                options={MINUTES}
                value={field.state.value}
                onValueChange={(val) => field.handleChange(val)}
                placeholder="นาที"
                className="w-24"
                aria-label="นาที"
              />
            )}
          />
          <span className="text-sm text-muted-foreground ml-1">น.</span>
        </div>
      </div>
    </div>
  );
}

export function BirthDataFormSkeleton({ showName = true, showSex = true }: { showName?: boolean, showSex?: boolean }) {
  return (
    <div className="flex flex-col gap-6">
      {showName && (
        <div className="flex flex-col gap-2 max-w-md">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-full" />
        </div>
      )}
      {showSex && (
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-10 w-32" />
        </div>
      )}
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-40" />
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-10 w-20" />
          <Skeleton className="h-10 w-44" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-24" />
        <div className="flex flex-wrap gap-2 items-center">
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-10 w-24" />
        </div>
      </div>
    </div>
  );
}
