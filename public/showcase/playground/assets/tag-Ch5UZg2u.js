var e={"default|false|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-surface-sunken text-ink border-border">
        Published
    </span>`,"default|false|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-surface-sunken text-ink border-border border-transparent">
        Published
    </span>`,"default|true|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-surface-sunken text-ink border-border">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"default|true|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-surface-sunken text-ink border-border border-transparent">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"success|false|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-success-soft text-success-ink border-success/25">
        Published
    </span>`,"success|false|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-success-soft text-success-ink border-success/25 border-transparent">
        Published
    </span>`,"success|true|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-success-soft text-success-ink border-success/25">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"success|true|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-success-soft text-success-ink border-success/25 border-transparent">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"processing|false|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-info-soft text-info-ink border-info/25">
        Published
    </span>`,"processing|false|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-info-soft text-info-ink border-info/25 border-transparent">
        Published
    </span>`,"processing|true|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-info-soft text-info-ink border-info/25">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"processing|true|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-info-soft text-info-ink border-info/25 border-transparent">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"warning|false|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-warning-soft text-warning-ink border-warning/25">
        Published
    </span>`,"warning|false|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-warning-soft text-warning-ink border-warning/25 border-transparent">
        Published
    </span>`,"warning|true|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-warning-soft text-warning-ink border-warning/25">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"warning|true|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-warning-soft text-warning-ink border-warning/25 border-transparent">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"error|false|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-danger-soft text-danger-ink border-danger/25">
        Published
    </span>`,"error|false|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-danger-soft text-danger-ink border-danger/25 border-transparent">
        Published
    </span>`,"error|true|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-danger-soft text-danger-ink border-danger/25">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"error|true|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-danger-soft text-danger-ink border-danger/25 border-transparent">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"magenta|false|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200 dark:bg-fuchsia-400/10 dark:text-fuchsia-400 dark:border-fuchsia-400/20">
        Published
    </span>`,"magenta|false|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200 dark:bg-fuchsia-400/10 dark:text-fuchsia-400 dark:border-fuchsia-400/20 border-transparent">
        Published
    </span>`,"magenta|true|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200 dark:bg-fuchsia-400/10 dark:text-fuchsia-400 dark:border-fuchsia-400/20">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"magenta|true|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200 dark:bg-fuchsia-400/10 dark:text-fuchsia-400 dark:border-fuchsia-400/20 border-transparent">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"volcano|false|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-400/10 dark:text-orange-400 dark:border-orange-400/20">
        Published
    </span>`,"volcano|false|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-400/10 dark:text-orange-400 dark:border-orange-400/20 border-transparent">
        Published
    </span>`,"volcano|true|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-400/10 dark:text-orange-400 dark:border-orange-400/20">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"volcano|true|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-400/10 dark:text-orange-400 dark:border-orange-400/20 border-transparent">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"gold|false|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-400/10 dark:text-yellow-500 dark:border-yellow-400/20">
        Published
    </span>`,"gold|false|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-400/10 dark:text-yellow-500 dark:border-yellow-400/20 border-transparent">
        Published
    </span>`,"gold|true|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-400/10 dark:text-yellow-500 dark:border-yellow-400/20">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"gold|true|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-400/10 dark:text-yellow-500 dark:border-yellow-400/20 border-transparent">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"lime|false|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-lime-50 text-lime-700 border-lime-200 dark:bg-lime-400/10 dark:text-lime-400 dark:border-lime-400/20">
        Published
    </span>`,"lime|false|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-lime-50 text-lime-700 border-lime-200 dark:bg-lime-400/10 dark:text-lime-400 dark:border-lime-400/20 border-transparent">
        Published
    </span>`,"lime|true|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-lime-50 text-lime-700 border-lime-200 dark:bg-lime-400/10 dark:text-lime-400 dark:border-lime-400/20">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"lime|true|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-lime-50 text-lime-700 border-lime-200 dark:bg-lime-400/10 dark:text-lime-400 dark:border-lime-400/20 border-transparent">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"cyan|false|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-400/10 dark:text-cyan-400 dark:border-cyan-400/20">
        Published
    </span>`,"cyan|false|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-400/10 dark:text-cyan-400 dark:border-cyan-400/20 border-transparent">
        Published
    </span>`,"cyan|true|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-400/10 dark:text-cyan-400 dark:border-cyan-400/20">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"cyan|true|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-400/10 dark:text-cyan-400 dark:border-cyan-400/20 border-transparent">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"geekblue|false|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-400/10 dark:text-indigo-400 dark:border-indigo-400/20">
        Published
    </span>`,"geekblue|false|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-400/10 dark:text-indigo-400 dark:border-indigo-400/20 border-transparent">
        Published
    </span>`,"geekblue|true|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-400/10 dark:text-indigo-400 dark:border-indigo-400/20">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"geekblue|true|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-400/10 dark:text-indigo-400 dark:border-indigo-400/20 border-transparent">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"purple|false|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-400/10 dark:text-purple-400 dark:border-purple-400/20">
        Published
    </span>`,"purple|false|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-400/10 dark:text-purple-400 dark:border-purple-400/20 border-transparent">
        Published
    </span>`,"purple|true|true":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-400/10 dark:text-purple-400 dark:border-purple-400/20">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`,"purple|true|false":`<span class="i-tag me-2 inline-flex h-[22px] items-center gap-1 rounded-sm border px-[7px] text-xs/5 whitespace-nowrap bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-400/10 dark:text-purple-400 dark:border-purple-400/20 border-transparent">
        Published
            <button
            type="button"
            class="-me-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-fast hover:bg-current/15 motion-reduce:transition-none"
            aria-label="Close"
            data-part="close"
            x-data
            x-on:click="const tag = $el.closest('.i-tag'); if (tag.dispatchEvent(new CustomEvent('close', { bubbles: true, cancelable: true, detail: $event }))) { const all = [...tag.parentElement.querySelectorAll(':scope > .i-tag > [data-part=close]')], at = all.indexOf($el); if (document.activeElement === $el) (all[at + 1] ?? all[at - 1])?.focus(); tag.remove() }"
        >
            <svg class="size-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
        </button>
    </span>`};export{e as default};