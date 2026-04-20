import { RiNumbersLine, RiQuestionLine } from "@remixicon/react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export const DAYS = Array.from({ length: 31 }, (_, i) => ({
  value: i + 1,
  label: (i + 1).toString().padStart(2, '0')
}))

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
    <div className="flex flex-col gap-6">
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
              <Select
                value={field.state.value.toString()}
                onValueChange={(val) => field.handleChange(Number(val))}
              >
                <SelectTrigger className="w-20">
                  <SelectValue placeholder="วันที่" />
                </SelectTrigger>
                <SelectContent>
                  {DAYS.map((d) => (
                    <SelectItem key={d.value} value={d.value.toString()}>
                      {d.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />

          <form.Field
            name="month"
            children={(field: any) => (
              <Select
                value={field.state.value.toString()}
                onValueChange={(val) => field.handleChange(Number(val))}
              >
                <SelectTrigger className="w-44">
                  <SelectValue placeholder="เดือน" />
                </SelectTrigger>
                <SelectContent>
                  {MONTHS.map((m) => (
                    <SelectItem key={m.value} value={m.value.toString()}>
                      {m.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />

          <form.Field
            name="year"
            children={(field: any) => (
              <Select
                value={field.state.value.toString()}
                onValueChange={(val) => field.handleChange(Number(val))}
              >
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="ปี" />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  {YEARS.map((y) => (
                    <SelectItem key={y.value} value={y.value.toString()}>
                      {y.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
              <Select
                value={field.state.value.toString()}
                onValueChange={(val) => field.handleChange(Number(val))}
              >
                <SelectTrigger aria-label="ชั่วโมง" className="w-24">
                  <SelectValue placeholder="ชม." />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  {HOURS.map((hour) => (
                    <SelectItem key={hour.value} value={hour.value.toString()}>
                      {hour.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <span className="text-muted-foreground">:</span>
          <form.Field
            name="timeMinute"
            children={(field: any) => (
              <Select
                value={field.state.value.toString()}
                onValueChange={(val) => field.handleChange(Number(val))}
              >
                <SelectTrigger aria-label="นาที" className="w-24">
                  <SelectValue placeholder="นาที" />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  {MINUTES.map((min) => (
                    <SelectItem key={min.value} value={min.value.toString()}>
                      {min.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
        <div className="flex gap-2">
          <Skeleton className="h-10 w-20" />
          <Skeleton className="h-10 w-44" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-24" />
        <div className="flex gap-2">
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-10 w-24" />
        </div>
      </div>
    </div>
  );
}
