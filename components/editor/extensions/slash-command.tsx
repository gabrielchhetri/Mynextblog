import React, { useCallback, useLayoutEffect, useState } from "react"
import { Editor, Range, Extension } from "@tiptap/core"
import { ReactRenderer } from "@tiptap/react"
import Suggestion from "@tiptap/suggestion"
import {
    Heading1,
    Heading2,
    Heading3,
    List,
    ListOrdered,
    Image as ImageIcon,
    Quote,
    Code,
    Sparkles,
    CheckSquare
} from "lucide-react"
import tippy from "tippy.js"

interface CommandItemProps {
    title: string
    description: string
    icon: React.ElementType
    command: (editor: { editor: Editor; range: Range }) => void
}

interface CommandListProps {
    items: CommandItemProps[]
    command: (item: CommandItemProps) => void
    editor: Editor
    range: Range
}

export const CommandList = React.forwardRef((props: CommandListProps, ref) => {
    const [selectedIndex, setSelectedIndex] = useState(0)

    const selectItem = useCallback((index: number) => {
        const item = props.items[index]
        if (item) {
            props.command(item)
        }
    }, [props])



    useLayoutEffect(() => {
        // Expose methods to the parent renderer
        if (typeof ref === 'object' && ref !== null) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (ref as any).current = {
                onKeyDown: ({ event }: { event: KeyboardEvent }) => {
                    if (event.key === "ArrowUp") {
                        setSelectedIndex((selectedIndex + props.items.length - 1) % props.items.length)
                        return true
                    }
                    if (event.key === "ArrowDown") {
                        setSelectedIndex((selectedIndex + 1) % props.items.length)
                        return true
                    }
                    if (event.key === "Enter") {
                        selectItem(selectedIndex)
                        return true
                    }
                    return false
                }
            }
        }
    }, [selectedIndex, props.items, selectItem, ref])

    return (
        <div className="items-center w-72 max-h-[330px] overflow-y-auto rounded-md border bg-popover p-2 text-popover-foreground shadow-md animate-in fade-in zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2">
            <div className="grid gap-1">
                <div className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
                    Basic Blocks
                </div>
                {props.items.map((item, index) => {
                    const isSelected = index === selectedIndex
                    return (
                        <button
                            key={index}
                            className={`flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none ${isSelected ? "bg-accent text-accent-foreground" : "hover:bg-accent hover:text-accent-foreground"
                                }`}
                            onClick={() => selectItem(index)}
                        >
                            <div className="flex items-center justify-center w-5 h-5 border rounded bg-background">
                                <item.icon className="w-3 h-3" />
                            </div>
                            <div className="flex flex-col items-start">
                                <span className="font-medium">{item.title}</span>
                                {/* <span className="text-xs text-muted-foreground">{item.description}</span> */}
                            </div>
                        </button>
                    )
                })}
            </div>
        </div>
    )
})

CommandList.displayName = "CommandList"

const renderItems = () => {
    let component: ReactRenderer | null = null
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let popup: any | null = null

    return {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        onStart: (props: { editor: Editor; clientRect: any }) => {
            component = new ReactRenderer(CommandList, {
                props,
                editor: props.editor,
            })

            if (!props.clientRect) {
                return
            }

            popup = tippy("body", {
                getReferenceClientRect: props.clientRect,
                appendTo: () => document.body,
                content: component.element,
                showOnCreate: true,
                interactive: true,
                trigger: "manual",
                placement: "bottom-start",
            })
        },

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        onUpdate(props: { editor: Editor; clientRect: any }) {
            component?.updateProps(props)

            if (!props.clientRect) {
                return
            }

            popup?.[0].setProps({
                getReferenceClientRect: props.clientRect,
            })
        },

        onKeyDown(props: { event: KeyboardEvent }) {
            if (props.event.key === "Escape") {
                popup?.[0].hide()
                return true
            }

            // Forward to component
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            return (component?.ref as any)?.onKeyDown(props)
        },

        onExit() {
            popup?.[0].destroy()
            component?.destroy()
        },
    }
}

const getSuggestionItems = ({ query }: { query: string }) => {
    const items: CommandItemProps[] = [
        {
            title: "Heading 1",
            description: "Big section heading.",
            icon: Heading1,
            command: ({ editor, range }) => {
                editor.chain().focus().deleteRange(range).setNode("heading", { level: 1 }).run()
            },
        },
        {
            title: "Heading 2",
            description: "Medium section heading.",
            icon: Heading2,
            command: ({ editor, range }) => {
                editor.chain().focus().deleteRange(range).setNode("heading", { level: 2 }).run()
            },
        },
        {
            title: "Heading 3",
            description: "Small section heading.",
            icon: Heading3,
            command: ({ editor, range }) => {
                editor.chain().focus().deleteRange(range).setNode("heading", { level: 3 }).run()
            },
        },
        {
            title: "Bullet List",
            description: "Create a simple bulleted list.",
            icon: List,
            command: ({ editor, range }) => {
                editor.chain().focus().deleteRange(range).toggleBulletList().run()
            },
        },
        {
            title: "Ordered List",
            description: "Create a numbered list.",
            icon: ListOrdered,
            command: ({ editor, range }) => {
                editor.chain().focus().deleteRange(range).toggleOrderedList().run()
            },
        },
        {
            title: "Task List",
            description: "Track tasks with a todo list.",
            icon: CheckSquare,
            command: ({ editor, range }) => {
                editor.chain().focus().deleteRange(range).toggleTaskList().run()
            },
        },
        {
            title: "Quote",
            description: "Capture a quote.",
            icon: Quote,
            command: ({ editor, range }) => {
                editor.chain().focus().deleteRange(range).toggleBlockquote().run()
            },
        },
        {
            title: "Code Block",
            description: "Capture a code snippet.",
            icon: Code,
            command: ({ editor, range }) => {
                editor.chain().focus().deleteRange(range).toggleCodeBlock().run()
            },
        },
        {
            title: "Image",
            description: "Upload or embed an image.",
            icon: ImageIcon,
            command: ({ editor, range }) => {
                // Placeholder: Trigger image upload dialog
                const url = window.prompt('Image URL')
                if (url) {
                    editor.chain().focus().deleteRange(range).setImage({ src: url }).run()
                }
            },
        },
        {
            title: "Ask AI",
            description: "Generate content with AI.",
            icon: Sparkles,
            command: ({ editor, range }) => {
                // Insert AI Block or trigger AI action
                // For now, we'll just insert a placeholder
                editor.chain().focus().deleteRange(range).insertContent("AI Generation Triggered...").run()
            },
        },
        {
            title: "Divider",
            description: "Insert a horizontal rule.",
            icon: Sparkles, // Or some other icon like Minimize or Minus
            command: ({ editor, range }) => {
                editor.chain().focus().deleteRange(range).setHorizontalRule().run()
            },
        },
    ]

    return items.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()))
}


export const SlashCommand = Extension.create({
    name: "slashCommand",

    addOptions() {
        return {
            suggestion: {
                char: "/",
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                command: ({ editor, range, props }: any) => {
                    props.command({ editor, range })
                },
            },
        }
    },

    addProseMirrorPlugins() {
        return [
            Suggestion({
                editor: this.editor,
                ...this.options.suggestion,
            }),
        ]
    },
})

export const slashCommandSuggestion = {
    items: getSuggestionItems,
    render: renderItems,
}
