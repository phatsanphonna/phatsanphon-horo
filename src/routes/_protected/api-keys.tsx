import { createFileRoute, useRouter } from '@tanstack/react-router'
import { useMutation } from '@tanstack/react-query'
import { listAPIKeys, generateServerAPIKey, revokeServerAPIKey } from '@/lib/functions/api-keys'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { RiAddLine, RiDeleteBinLine, RiFileCopyLine, RiKey2Line, RiTimeLine } from '@remixicon/react'
import { toast } from 'sonner'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useState } from 'react'
import { useServerFn } from '@tanstack/react-start'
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
import { Spinner } from '@/components/ui/spinner'

export const Route = createFileRoute('/_protected/api-keys')({
  loader: () => listAPIKeys(),
  component: RouteComponent,
})

function RouteComponent() {
  const router = useRouter()
  const apiKeys = Route.useLoaderData()
  const generateAPIKey = useServerFn(generateServerAPIKey)
  const revokeAPIKey = useServerFn(revokeServerAPIKey)

  const [comment, setComment] = useState('')
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [newKey, setNewKey] = useState<string | null>(null)
  const [keyToRevoke, setKeyToRevoke] = useState<string | null>(null)


  const createMutation = useMutation({
    mutationFn: (data: { comment?: string }) => generateAPIKey({ data }),
    onSuccess: (data) => {
      router.invalidate()
      setNewKey(data.key)
      setComment('')
      toast.success('API Key generated successfully')
    },
    onError: () => toast.error('Failed to generate API Key')
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => revokeAPIKey({ data: id }),
    onSuccess: () => {
      router.invalidate()
      toast.success('API Key revoked')
    },
    onError: () => toast.error('Failed to revoke API Key')
  })

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard')
  }

  const maskKey = (key: string) => {
    return `${key.slice(0, 8)}...${key.slice(-4)}`
  }

  const formatDate = (date: string | Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(date))
  }

  return (
    <div className="flex flex-col gap-8 py-10 px-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">API Keys</h1>
        </div>

        <Dialog
          open={isCreateOpen}
          onOpenChange={(open) => {
            setIsCreateOpen(open)
            if (!open) {
              setNewKey(null)
              setComment('')
            }
          }}
        >
          <DialogTrigger asChild>
            <Button>
              <RiAddLine />
              สร้าง API Key
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{newKey ? 'สร้าง API Key สำเร็จ' : 'สร้าง API Key'}</DialogTitle>
              <DialogDescription>
                {newKey
                  ? "Make sure to copy your new API key now. You won't be able to see it again!"
                  : "Give your API key a name to help you remember where it's used."}
              </DialogDescription>
            </DialogHeader>

            {newKey ? (
              <div className="space-y-4 py-4">
                <div className="relative group">
                  <div className="absolute inset-0 bg-primary/5 rounded-lg blur-xl group-hover:bg-primary/10 transition-colors" />
                  <div className="relative p-4 bg-muted/50 rounded-lg border border-primary/20 font-mono text-sm break-all flex items-center justify-between gap-4">
                    <span>{newKey}</span>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => copyToClipboard(newKey)}
                    >
                      <RiFileCopyLine />
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="comment">ชื่อ API Key</Label>
                  <Input
                    id="comment"
                    placeholder="Production Website"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                </div>
              </div>
            )}

            <DialogFooter>
              {newKey ? (
                <Button
                  onClick={() => {
                    setIsCreateOpen(false)
                    setNewKey(null)
                    setComment('')
                  }}
                  className="w-full"
                >
                  Done
                </Button>
              ) : (
                <Button
                  onClick={() => createMutation.mutate({ comment })}
                  disabled={createMutation.isPending}
                  className="w-full"
                >
                  {createMutation.isPending && <Spinner />} สร้าง API Key
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <AlertDialog open={!!keyToRevoke} onOpenChange={(open) => !open && setKeyToRevoke(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your
              API key and anyone using it will lose access immediately.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (keyToRevoke) {
                  deleteMutation.mutate(keyToRevoke)
                  setKeyToRevoke(null)
                }
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Revoke Key
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="rounded-md border overflow-x-auto bg-background/50 backdrop-blur-sm">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="w-[300px]">ชื่อ</TableHead>
              <TableHead>Key</TableHead>
              <TableHead>สร้างเมื่อ</TableHead>
              <TableHead className="text-right">จัดการ</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {apiKeys?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="h-64 text-center">
                  <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground">
                    <div className="p-4 rounded-full bg-muted/50">
                      <RiKey2Line className="size-10" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-medium text-foreground">ไม่พบ API Key</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => setIsCreateOpen(true)}>
                      สร้าง API Key
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              apiKeys?.map((key) => (
                <TableRow key={key.id} className="group transition-colors">
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <span className="whitespace-nowrap">{key.comment || 'ไม่ระบุชื่อ'}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <code className="text-sm bg-muted px-2 py-0.5 rounded font-mono text-muted-foreground whitespace-nowrap">
                      {maskKey(key.key)}
                    </code>
                  </TableCell>
                  <TableCell className="text-muted-foreground whitespace-nowrap">
                    <div className="flex items-center gap-1.5 text-xs">
                      <RiTimeLine className="size-3" />
                      {formatDate(key.createdAt)}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-muted-foreground hover:text-destructive transition-colors"
                      onClick={() => setKeyToRevoke(key.id)}
                      disabled={deleteMutation.isPending}
                    >
                      <RiDeleteBinLine className="size-4" />
                    </Button>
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
