"use client"

import React from "react"
import { ListBox, ListBoxItem } from "react-aria-components"
import { tv } from "tailwind-variants"

export default function RootPage() {
  const [color, setColor] = React.useState<"neutral" | "blue" | "red" | undefined>(undefined)

  const { list, item } = listVariants({ size: "sm" })
  return (
    <div className={"flex h-dvh w-dvw flex-col items-center justify-center"}>
      <button
        onClick={() => setColor(color === "red" ? "neutral" : color === "blue" ? "red" : "blue")}
        className={buttonVariants({ color, size: "sm", isDisabled: true })}
      >
        Submit
      </button>
      <ListBox className={list()} selectionMode="single">
        <ListBoxItem className={item()}>
          {(renderProps) => {
            return renderProps.isSelected ? "Item 1 (Selected)" : "Item 1"
          }}
        </ListBoxItem>
        <ListBoxItem className={item()}>Item 2</ListBoxItem>
        <ListBoxItem className={item()}>Item 3</ListBoxItem>
      </ListBox>
      <p className={[].join(" ")}></p>
    </div>
  )
}

const buttonVariants = tv({
  base: ["font-semibold rounded-lg", "cursor-pointer hover:opacity-70"],
  variants: {
    color: {
      neutral: "bg-neutral-500 text-neutral-50",
      blue: "bg-blue-500 text-blue-50",
      red: "bg-red-500 text-red-50",
    },
    size: {
      sm: "text-sm px-4 py-2 rounded-sm",
      md: "text-base px-6 py-3 rounded-md",
      lg: "text-lg px-8 py-4 rounded-lg",
    },
    isDisabled: {
      true: "opacity-50",
    },
  },
  compoundVariants: [
    {
      color: "neutral",
      isDisabled: true,
      class: "bg-transparent text-neutral-500",
    },
  ],
  defaultVariants: {
    color: "neutral",
    size: "md",
  },
})

const listVariants = tv({
  slots: {
    list: [
      // padding & layout
      "flex flex-col gap-1",
      // border & background
      "mt-4",
    ],
    item: ["flex items-center", "data-selected:bg-blue-500 data-selected:font-bold"],
  },
  variants: {
    size: {
      sm: {
        list: "",
        item: "",
      },
    },
  },
})
