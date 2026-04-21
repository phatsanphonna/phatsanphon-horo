/**
 * VirtualSelect — A high-performance select dropdown built with TanStack Virtual
 * and Shadcn Popover. Designed as a drop-in replacement for <Select> in large lists.
 * The virtualizer is mounted inside a child component so it only runs when the
 * Popover Portal is in the DOM.
 */
import * as React from "react"
import { useVirtualizer } from "@tanstack/react-virtual"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { RiArrowDownSLine, RiCheckLine } from "@remixicon/react"

export interface VirtualSelectOption {
  value: number
  label: string
}

interface VirtualSelectProps {
  options: VirtualSelectOption[]
  value: number
  onValueChange: (value: number) => void
  placeholder?: string
  className?: string
  "aria-label"?: string
}

const ITEM_HEIGHT = 36
const VISIBLE_ITEMS = 8

/** Inner list — only mounted when the Popover is open, so parentRef is always valid */
function VirtualList({
  options,
  value,
  onValueChange,
}: Pick<VirtualSelectProps, "options" | "value" | "onValueChange">) {
  const parentRef = React.useRef<HTMLDivElement>(null)

  const virtualizer = useVirtualizer({
    count: options.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ITEM_HEIGHT,
    overscan: 5,
  })

  // Scroll to selected item on first render
  React.useLayoutEffect(() => {
    const idx = options.findIndex((o) => o.value === value)
    if (idx !== -1) {
      virtualizer.scrollToIndex(idx, { align: "center" })
    }
  }, [])

  const listHeight = Math.min(options.length * ITEM_HEIGHT, VISIBLE_ITEMS * ITEM_HEIGHT)

  return (
    <div
      ref={parentRef}
      style={{ height: listHeight }}
      className="overflow-y-auto overscroll-contain"
    >
      <div style={{ height: virtualizer.getTotalSize(), position: "relative" }}>
        {virtualizer.getVirtualItems().map((virtualRow) => {
          const option = options[virtualRow.index]
          const isSelected = option.value === value
          return (
            <div
              key={option.value}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: `${virtualRow.size}px`,
                transform: `translateY(${virtualRow.start}px)`,
              }}
            >
              <button
                type="button"
                className={cn(
                  "flex w-full items-center gap-2 rounded-xl px-3 text-sm cursor-default select-none transition-colors whitespace-nowrap",
                  "hover:bg-foreground/10 focus:bg-foreground/10 focus:outline-none",
                  isSelected && "font-medium bg-foreground/5"
                )}
                style={{ height: ITEM_HEIGHT }}
                onClick={() => onValueChange(option.value)}
              >
                <span className="flex-1 text-left">{option.label}</span>
                {isSelected && <RiCheckLine className="size-4 shrink-0" />}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function VirtualSelect({
  options,
  value,
  onValueChange,
  placeholder = "เลือก",
  className,
  "aria-label": ariaLabel,
}: VirtualSelectProps) {
  const [open, setOpen] = React.useState(false)
  const selectedOption = options.find((o) => o.value === value)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-label={ariaLabel}
          className={cn(
            "flex w-fit items-center justify-between gap-1.5 rounded-4xl border border-input bg-input/30 px-3 py-2 text-sm whitespace-nowrap transition-colors outline-none",
            "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
            "disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-input/50",
            "h-9",
            !selectedOption && "text-muted-foreground",
            className
          )}
        >
          <span>{selectedOption ? selectedOption.label : placeholder}</span>
          <RiArrowDownSLine className="size-4 text-muted-foreground shrink-0" />
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        sideOffset={4}
        className="p-1 w-auto min-w-[var(--radix-popover-trigger-width)]"
      >
        {open && (
          <VirtualList
            options={options}
            value={value}
            onValueChange={(val) => {
              onValueChange(val)
              setOpen(false)
            }}
          />
        )}
      </PopoverContent>
    </Popover>
  )
}
