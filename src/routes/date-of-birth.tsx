import { createFileRoute, useRouter, Link } from '@tanstack/react-router'
import { useMutation } from '@tanstack/react-query'
import { listSavedBirthDates, removeBirthDate } from '@/lib/functions/date-of-birth'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { RiCake2Line, RiDeleteBinLine, RiExternalLinkLine, RiTimeLine } from '@remixicon/react'
import { toast } from 'sonner'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useState } from 'react'
import { useServerFn } from '@tanstack/react-start'

export const Route = createFileRoute('/date-of-birth')({
  loader: () => listSavedBirthDates(),
  component: RouteComponent,
})

function RouteComponent() {
  const router = useRouter()
  const birthDates = Route.useLoaderData()
  const removeBirthDateFn = useServerFn(removeBirthDate)
  const [idToDelete, setIdToDelete] = useState<string | null>(null)

  const deleteMutation = useMutation({
    mutationFn: (id: string) => removeBirthDateFn({ data: id }),
    onSuccess: () => {
      router.invalidate()
      toast.success('ลบข้อมูลเรียบร้อยแล้ว')
    },
    onError: () => toast.error('เกิดข้อผิดพลาดในการลบข้อมูล')
  })

  const formatDate = (date: string | Date) => {
    return new Intl.DateTimeFormat('th-TH', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(date))
  }

  return (
    <div className="flex flex-col gap-8 py-10 px-4 mx-auto w-full">
      <div className="space-y-1 text-left w-full">
        <h1 className="text-3xl font-bold tracking-tight">ข้อมูลวันเกิดที่บันทึกไว้</h1>
        <p className="text-muted-foreground">
          จัดการรายการวันเดือนปีเกิดที่คุณบันทึกไว้เพื่อใช้ในการคำนวณดวงชะตา
        </p>
      </div>

      <AlertDialog open={!!idToDelete} onOpenChange={(open) => !open && setIdToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>ยืนยันการลบข้อมูล?</AlertDialogTitle>
            <AlertDialogDescription>
              การกระทำนี้ไม่สามารถย้อนกลับได้ ข้อมูลวันเกิดนี้จะถูกลบออกจากระบบของคุณอย่างถาวร
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (idToDelete) {
                  deleteMutation.mutate(idToDelete)
                  setIdToDelete(null)
                }
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              ลบข้อมูล
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="rounded-md border overflow-x-auto bg-background/50 backdrop-blur-sm">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="w-[300px]">ชื่อ</TableHead>
              <TableHead>วัน เดือน ปี</TableHead>
              <TableHead>บันทึกเมื่อ</TableHead>
              <TableHead className="text-right">จัดการ</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {birthDates?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="h-64 text-center">
                  <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground">
                    <div className="p-4 rounded-full bg-muted/50">
                      <RiCake2Line className="size-10" />
                    </div>
                    <p className="font-medium text-foreground">ยังไม่มีข้อมูลที่บันทึกไว้</p>
                    <Link to="/seven-number">
                      <Button variant="outline" size="sm">
                        ไปหน้าคำนวณดวง
                      </Button>
                    </Link>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              birthDates?.map((item) => (
                <TableRow key={item.id} className="group transition-colors">
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <span className="whitespace-nowrap">{item.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm whitespace-nowrap">
                      {item.day} {new Date(item.year, item.month - 1, item.day).toLocaleDateString('th-TH', { month: 'long' })} {item.year + 543}
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground whitespace-nowrap">
                    <div className="flex items-center gap-1.5 text-xs">
                      <RiTimeLine className="size-3" />
                      {formatDate(item.createdAt)}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-destructive transition-colors"
                        onClick={() => setIdToDelete(item.id)}
                        disabled={deleteMutation.isPending}
                      >
                        <RiDeleteBinLine className="size-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
