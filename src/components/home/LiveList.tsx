'use client'

import { useRef, useState } from 'react'
import {
    IBadge,
    IButton,
    IFormItem,
    IInput,
    IModal,
    ISegmented,
    ITable,
    ITextarea,
    IToast,
    IspaProvider,
    message,
    type ITableColumn,
} from '@ispa-tech/element-react'

// Only the files that these components need, as the readme of the package lists them. `checkbox`, `pagination` and
// `select` belong to parts of the table that this list does not use.
import '@ispa-tech/element-css/tokens.css'
import '@ispa-tech/element-css/badge.css'
import '@ispa-tech/element-css/button.css'
import '@ispa-tech/element-css/empty.css'
import '@ispa-tech/element-css/form-item.css'
import '@ispa-tech/element-css/input.css'
import '@ispa-tech/element-css/modal.css'
import '@ispa-tech/element-css/segmented.css'
import '@ispa-tech/element-css/spin.css'
import '@ispa-tech/element-css/table.css'
import '@ispa-tech/element-css/textarea.css'
import '@ispa-tech/element-css/toast.css'

import { type HomeMessages } from '@/lib/home-messages'

type Texts = HomeMessages['live']
type Filter = 'all' | 'open' | 'done'
type Request = { id: number; title: string; place: string; person: string; done: boolean }

// Invented people and rooms.
const people = [
    ['204', 'Đặng Thu Hà', false],
    ['112', 'Marta Ruiz', false],
    ['307', 'Lê Quang Vinh', true],
    ['018', 'Jonas Weber', false],
    ['221', 'Nguyễn Bảo Châu', true],
] as const

/** "dang" finds "Đặng". */
const plain = (text: string) =>
    text.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').toLowerCase()

export default function LiveList({ texts }: { texts: Texts }) {
    const [requests, setRequests] = useState<Request[]>(() =>
        people.map(([room, person, done], index) => ({
            id: index + 1,
            title: texts.items[index],
            place: texts.room.replace('{room}', room),
            person,
            done,
        }))
    )
    const [query, setQuery] = useState('')
    const [filter, setFilter] = useState<Filter>('all')
    const [closing, setClosing] = useState<Request | null>(null)
    const [open, setOpen] = useState(false)
    const [note, setNote] = useState('')
    const [refused, setRefused] = useState(false)
    const searchField = useRef<HTMLInputElement>(null)
    const noteField = useRef<HTMLTextAreaElement>(null)

    const strings: Record<string, string> = {
        'ispa.input.clear': texts.clear,
        'ispa.modal.close': texts.cancel,
        'ispa.toast.dismiss': texts.dismiss,
        'ispa.toast.label': texts.messages,
    }

    const found = requests.filter((request) =>
        plain(`${request.title} ${request.place} ${request.person}`).includes(plain(query.trim()))
    )
    const shown = found.filter(
        (request) => filter === 'all' || request.done === (filter === 'done')
    )
    const count = (label: string, list: Request[]) => `${label} ${list.length}`

    function setDone(id: number, done: boolean) {
        setRequests((list) =>
            list.map((request) => (request.id === id ? { ...request, done } : request))
        )
    }

    function ask(request: Request) {
        setClosing(request)
        setNote('')
        setRefused(false)
        setOpen(true)
    }

    async function save() {
        if (!closing) return
        if (!note.trim()) {
            setRefused(true)
            noteField.current?.focus()
            return
        }
        // Stands for the request to a server: OK is busy until it settles.
        await new Promise((resolve) => setTimeout(resolve, 700))
        setDone(closing.id, true)
        setOpen(false)
        message.success({
            content: texts.closed,
            action: { label: texts.undo, onClick: () => setDone(closing.id, false) },
        })
    }

    const columns: Array<ITableColumn<Request>> = [
        {
            key: 'request',
            title: texts.request,
            render: (_, request) => (
                <div className="min-w-0">
                    <div className="font-medium">{request.title}</div>
                    <div className="mt-0.5 text-[color:var(--color-ink-muted)]">
                        {request.place}, {request.person}
                    </div>
                    <div className="mt-1.5 sm:hidden">
                        <Status done={request.done} texts={texts} />
                    </div>
                </div>
            ),
        },
        {
            key: 'status',
            title: texts.status,
            width: 130,
            render: (_, request) => <Status done={request.done} texts={texts} />,
        },
        {
            key: 'action',
            title: texts.action,
            align: 'right',
            width: 110,
            render: (_, request) =>
                request.done ? (
                    <IButton
                        size="sm"
                        variant="text"
                        aria-label={`${texts.reopen}: ${request.title}`}
                        onClick={() => {
                            setDone(request.id, false)
                            message.info(texts.reopened)
                            if (filter === 'done') searchField.current?.focus()
                        }}
                    >
                        {texts.reopen}
                    </IButton>
                ) : (
                    <IButton
                        size="sm"
                        aria-label={`${texts.close}: ${request.title}`}
                        aria-haspopup="dialog"
                        onClick={() => ask(request)}
                    >
                        {texts.close}
                    </IButton>
                ),
        },
    ]

    return (
        <IspaProvider t={(key, fallback) => strings[key] ?? fallback}>
            <div className="flex flex-col gap-3 p-4 text-sm leading-5 text-[color:var(--color-ink)] sm:p-5">
                <div className="flex flex-wrap items-center gap-3">
                    <IInput
                        ref={searchField}
                        type="text"
                        className="min-w-0 flex-[1_1_12rem]"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder={texts.search}
                        aria-label={texts.search}
                        allowClear
                    />
                    <ISegmented
                        aria-label={texts.status}
                        value={filter}
                        onChange={(value) => setFilter(value as Filter)}
                        options={[
                            { value: 'all', label: count(texts.all, found) },
                            {
                                value: 'open',
                                label: count(
                                    texts.open,
                                    found.filter((request) => !request.done)
                                ),
                            },
                            {
                                value: 'done',
                                label: count(
                                    texts.done,
                                    found.filter((request) => request.done)
                                ),
                            },
                        ]}
                    />
                </div>
                {/* The adapter has no way to leave a column out on a narrow screen, so the page hides it. */}
                <ITable
                    className="max-sm:[&_:is(th,td,col):nth-child(2)]:hidden"
                    size="small"
                    columns={columns}
                    dataSource={shown}
                    rowKey="id"
                    pagination={false}
                    emptyText={texts.empty}
                />
            </div>
            <IModal
                open={open}
                title={texts.dialogTitle}
                okText={texts.confirm}
                cancelText={texts.cancel}
                width={440}
                onClose={() => setOpen(false)}
                onOk={save}
                onAfterOpenChange={(isOpen) => {
                    // The row, and the button in it, may have left the list.
                    if (!isOpen && document.activeElement === document.body)
                        searchField.current?.focus()
                }}
            >
                <p className="mb-4">
                    {closing?.title}. {closing?.place}, {closing?.person}
                </p>
                <IFormItem
                    label={texts.note}
                    required
                    help={texts.noteHelp}
                    error={refused ? texts.noteError : undefined}
                >
                    <ITextarea
                        ref={noteField}
                        value={note}
                        rows={3}
                        onChange={(event) => {
                            setNote(event.target.value)
                            setRefused(false)
                        }}
                    />
                </IFormItem>
            </IModal>
            <IToast />
        </IspaProvider>
    )
}

function Status({ done, texts }: { done: boolean; texts: Texts }) {
    return (
        <IBadge variant={done ? 'success' : 'warning'} dot>
            {done ? texts.statusDone : texts.statusOpen}
        </IBadge>
    )
}
