var e={"success|":`<div x-data="ispaToast()" x-on:focusin="onFocusIn($event)" class="i-toast pointer-events-none fixed inset-x-0 top-auto bottom-0 z-2000 m-0 h-auto w-auto border-0 bg-transparent overflow-visible p-4 sm:left-auto sm:w-104 sm:max-w-full">
    
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-part="announcer" x-text="polite"></div>
    <div class="sr-only" role="alert" aria-live="assertive" aria-atomic="true" data-part="announcer" x-text="assertive"></div>
    
    <div class="flex flex-col gap-2" data-label="Messages" :role="list.length ? 'region' : null" :aria-label="list.length ? $el.dataset.label : null">
        <template x-for="item in list" :key="item.id">
            <div
                class="pointer-events-auto flex translate-x-(--dx) touch-pan-y animate-slide-in items-start gap-3 rounded-lg bg-surface p-3 text-sm text-ink shadow-lg inset-ring inset-ring-border expressive:[animation-duration:280ms] depth:bg-glass depth:backdrop-blur-md depth:inset-ring-glass-line depth:shadow-lift"
                :data-id="item.id"
                :data-variant="item.variant"
                data-part="toast"
                x-on:pointerenter="$event.pointerType === 'touch' || pause(item.id)"
                x-on:pointerleave="$event.pointerType === 'touch' || resume(item.id)"
                x-on:focusin="pause(item.id, 'focus')"
                x-on:focusout="resume(item.id, 'focus')"
                x-on:keydown.escape.prevent="dismiss(item.id)"
                x-on:pointerdown="onPointerDown($event)"
                x-on:pointermove="onPointerMove($event)"
                x-on:pointerup="onPointerEnd($event, item.id)"
                x-on:pointercancel="onPointerEnd($event, item.id)"
            >
                
                <template x-if="item.variant === 'loading'">
                    <span class="m-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent text-ink-muted motion-reduce:animate-none" aria-hidden="true" data-part="icon"></span>
                </template>
                <template x-if="item.variant !== 'loading'">
                    <svg
                        class="size-5 shrink-0"
                        :class="{ 'text-info-mark': item.variant === 'info', 'text-success-mark': item.variant === 'success', 'text-warning-mark': item.variant === 'warning', 'text-danger-mark': item.variant === 'danger' }"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        data-part="icon"
                    ><path fill-rule="evenodd" clip-rule="evenodd" :d="icon(item.variant)"></path></svg>
                </template>
                <div class="min-w-0 flex-1 wrap-break-word" data-part="content" x-text="item.content"></div>
                <template x-if="item.action">
                    <button
                        type="button"
                        class="-my-1 inline-flex max-w-1/2 shrink-0 cursor-pointer rounded-md px-2 py-1 text-left font-medium text-primary-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        data-part="action"
                        x-text="item.action.label"
                        x-on:click="act(item)"
                    ></button>
                </template>
                <button
                    type="button"
                    class="-m-1 inline-flex shrink-0 cursor-pointer rounded-md p-1 text-ink-muted hover:bg-surface-hover hover:text-ink"
                    aria-label="Dismiss"
                    data-part="dismiss"
                    x-on:click="dismiss(item.id)"
                >
                    <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                </button>
            </div>
        </template>
    </div>
</div>

<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$ispaToast.success('The post is saved')"> Save</button>`,"success|0":`<div x-data="ispaToast()" x-on:focusin="onFocusIn($event)" class="i-toast pointer-events-none fixed inset-x-0 top-auto bottom-0 z-2000 m-0 h-auto w-auto border-0 bg-transparent overflow-visible p-4 sm:left-auto sm:w-104 sm:max-w-full">
    
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-part="announcer" x-text="polite"></div>
    <div class="sr-only" role="alert" aria-live="assertive" aria-atomic="true" data-part="announcer" x-text="assertive"></div>
    
    <div class="flex flex-col gap-2" data-label="Messages" :role="list.length ? 'region' : null" :aria-label="list.length ? $el.dataset.label : null">
        <template x-for="item in list" :key="item.id">
            <div
                class="pointer-events-auto flex translate-x-(--dx) touch-pan-y animate-slide-in items-start gap-3 rounded-lg bg-surface p-3 text-sm text-ink shadow-lg inset-ring inset-ring-border expressive:[animation-duration:280ms] depth:bg-glass depth:backdrop-blur-md depth:inset-ring-glass-line depth:shadow-lift"
                :data-id="item.id"
                :data-variant="item.variant"
                data-part="toast"
                x-on:pointerenter="$event.pointerType === 'touch' || pause(item.id)"
                x-on:pointerleave="$event.pointerType === 'touch' || resume(item.id)"
                x-on:focusin="pause(item.id, 'focus')"
                x-on:focusout="resume(item.id, 'focus')"
                x-on:keydown.escape.prevent="dismiss(item.id)"
                x-on:pointerdown="onPointerDown($event)"
                x-on:pointermove="onPointerMove($event)"
                x-on:pointerup="onPointerEnd($event, item.id)"
                x-on:pointercancel="onPointerEnd($event, item.id)"
            >
                
                <template x-if="item.variant === 'loading'">
                    <span class="m-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent text-ink-muted motion-reduce:animate-none" aria-hidden="true" data-part="icon"></span>
                </template>
                <template x-if="item.variant !== 'loading'">
                    <svg
                        class="size-5 shrink-0"
                        :class="{ 'text-info-mark': item.variant === 'info', 'text-success-mark': item.variant === 'success', 'text-warning-mark': item.variant === 'warning', 'text-danger-mark': item.variant === 'danger' }"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        data-part="icon"
                    ><path fill-rule="evenodd" clip-rule="evenodd" :d="icon(item.variant)"></path></svg>
                </template>
                <div class="min-w-0 flex-1 wrap-break-word" data-part="content" x-text="item.content"></div>
                <template x-if="item.action">
                    <button
                        type="button"
                        class="-my-1 inline-flex max-w-1/2 shrink-0 cursor-pointer rounded-md px-2 py-1 text-left font-medium text-primary-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        data-part="action"
                        x-text="item.action.label"
                        x-on:click="act(item)"
                    ></button>
                </template>
                <button
                    type="button"
                    class="-m-1 inline-flex shrink-0 cursor-pointer rounded-md p-1 text-ink-muted hover:bg-surface-hover hover:text-ink"
                    aria-label="Dismiss"
                    data-part="dismiss"
                    x-on:click="dismiss(item.id)"
                >
                    <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                </button>
            </div>
        </template>
    </div>
</div>

<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$ispaToast.success('The post is saved', 0)"> Save</button>`,"success|8":`<div x-data="ispaToast()" x-on:focusin="onFocusIn($event)" class="i-toast pointer-events-none fixed inset-x-0 top-auto bottom-0 z-2000 m-0 h-auto w-auto border-0 bg-transparent overflow-visible p-4 sm:left-auto sm:w-104 sm:max-w-full">
    
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-part="announcer" x-text="polite"></div>
    <div class="sr-only" role="alert" aria-live="assertive" aria-atomic="true" data-part="announcer" x-text="assertive"></div>
    
    <div class="flex flex-col gap-2" data-label="Messages" :role="list.length ? 'region' : null" :aria-label="list.length ? $el.dataset.label : null">
        <template x-for="item in list" :key="item.id">
            <div
                class="pointer-events-auto flex translate-x-(--dx) touch-pan-y animate-slide-in items-start gap-3 rounded-lg bg-surface p-3 text-sm text-ink shadow-lg inset-ring inset-ring-border expressive:[animation-duration:280ms] depth:bg-glass depth:backdrop-blur-md depth:inset-ring-glass-line depth:shadow-lift"
                :data-id="item.id"
                :data-variant="item.variant"
                data-part="toast"
                x-on:pointerenter="$event.pointerType === 'touch' || pause(item.id)"
                x-on:pointerleave="$event.pointerType === 'touch' || resume(item.id)"
                x-on:focusin="pause(item.id, 'focus')"
                x-on:focusout="resume(item.id, 'focus')"
                x-on:keydown.escape.prevent="dismiss(item.id)"
                x-on:pointerdown="onPointerDown($event)"
                x-on:pointermove="onPointerMove($event)"
                x-on:pointerup="onPointerEnd($event, item.id)"
                x-on:pointercancel="onPointerEnd($event, item.id)"
            >
                
                <template x-if="item.variant === 'loading'">
                    <span class="m-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent text-ink-muted motion-reduce:animate-none" aria-hidden="true" data-part="icon"></span>
                </template>
                <template x-if="item.variant !== 'loading'">
                    <svg
                        class="size-5 shrink-0"
                        :class="{ 'text-info-mark': item.variant === 'info', 'text-success-mark': item.variant === 'success', 'text-warning-mark': item.variant === 'warning', 'text-danger-mark': item.variant === 'danger' }"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        data-part="icon"
                    ><path fill-rule="evenodd" clip-rule="evenodd" :d="icon(item.variant)"></path></svg>
                </template>
                <div class="min-w-0 flex-1 wrap-break-word" data-part="content" x-text="item.content"></div>
                <template x-if="item.action">
                    <button
                        type="button"
                        class="-my-1 inline-flex max-w-1/2 shrink-0 cursor-pointer rounded-md px-2 py-1 text-left font-medium text-primary-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        data-part="action"
                        x-text="item.action.label"
                        x-on:click="act(item)"
                    ></button>
                </template>
                <button
                    type="button"
                    class="-m-1 inline-flex shrink-0 cursor-pointer rounded-md p-1 text-ink-muted hover:bg-surface-hover hover:text-ink"
                    aria-label="Dismiss"
                    data-part="dismiss"
                    x-on:click="dismiss(item.id)"
                >
                    <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                </button>
            </div>
        </template>
    </div>
</div>

<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$ispaToast.success('The post is saved', 8)"> Save</button>`,"info|":`<div x-data="ispaToast()" x-on:focusin="onFocusIn($event)" class="i-toast pointer-events-none fixed inset-x-0 top-auto bottom-0 z-2000 m-0 h-auto w-auto border-0 bg-transparent overflow-visible p-4 sm:left-auto sm:w-104 sm:max-w-full">
    
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-part="announcer" x-text="polite"></div>
    <div class="sr-only" role="alert" aria-live="assertive" aria-atomic="true" data-part="announcer" x-text="assertive"></div>
    
    <div class="flex flex-col gap-2" data-label="Messages" :role="list.length ? 'region' : null" :aria-label="list.length ? $el.dataset.label : null">
        <template x-for="item in list" :key="item.id">
            <div
                class="pointer-events-auto flex translate-x-(--dx) touch-pan-y animate-slide-in items-start gap-3 rounded-lg bg-surface p-3 text-sm text-ink shadow-lg inset-ring inset-ring-border expressive:[animation-duration:280ms] depth:bg-glass depth:backdrop-blur-md depth:inset-ring-glass-line depth:shadow-lift"
                :data-id="item.id"
                :data-variant="item.variant"
                data-part="toast"
                x-on:pointerenter="$event.pointerType === 'touch' || pause(item.id)"
                x-on:pointerleave="$event.pointerType === 'touch' || resume(item.id)"
                x-on:focusin="pause(item.id, 'focus')"
                x-on:focusout="resume(item.id, 'focus')"
                x-on:keydown.escape.prevent="dismiss(item.id)"
                x-on:pointerdown="onPointerDown($event)"
                x-on:pointermove="onPointerMove($event)"
                x-on:pointerup="onPointerEnd($event, item.id)"
                x-on:pointercancel="onPointerEnd($event, item.id)"
            >
                
                <template x-if="item.variant === 'loading'">
                    <span class="m-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent text-ink-muted motion-reduce:animate-none" aria-hidden="true" data-part="icon"></span>
                </template>
                <template x-if="item.variant !== 'loading'">
                    <svg
                        class="size-5 shrink-0"
                        :class="{ 'text-info-mark': item.variant === 'info', 'text-success-mark': item.variant === 'success', 'text-warning-mark': item.variant === 'warning', 'text-danger-mark': item.variant === 'danger' }"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        data-part="icon"
                    ><path fill-rule="evenodd" clip-rule="evenodd" :d="icon(item.variant)"></path></svg>
                </template>
                <div class="min-w-0 flex-1 wrap-break-word" data-part="content" x-text="item.content"></div>
                <template x-if="item.action">
                    <button
                        type="button"
                        class="-my-1 inline-flex max-w-1/2 shrink-0 cursor-pointer rounded-md px-2 py-1 text-left font-medium text-primary-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        data-part="action"
                        x-text="item.action.label"
                        x-on:click="act(item)"
                    ></button>
                </template>
                <button
                    type="button"
                    class="-m-1 inline-flex shrink-0 cursor-pointer rounded-md p-1 text-ink-muted hover:bg-surface-hover hover:text-ink"
                    aria-label="Dismiss"
                    data-part="dismiss"
                    x-on:click="dismiss(item.id)"
                >
                    <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                </button>
            </div>
        </template>
    </div>
</div>

<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$ispaToast.info('The post is saved')"> Save</button>`,"info|0":`<div x-data="ispaToast()" x-on:focusin="onFocusIn($event)" class="i-toast pointer-events-none fixed inset-x-0 top-auto bottom-0 z-2000 m-0 h-auto w-auto border-0 bg-transparent overflow-visible p-4 sm:left-auto sm:w-104 sm:max-w-full">
    
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-part="announcer" x-text="polite"></div>
    <div class="sr-only" role="alert" aria-live="assertive" aria-atomic="true" data-part="announcer" x-text="assertive"></div>
    
    <div class="flex flex-col gap-2" data-label="Messages" :role="list.length ? 'region' : null" :aria-label="list.length ? $el.dataset.label : null">
        <template x-for="item in list" :key="item.id">
            <div
                class="pointer-events-auto flex translate-x-(--dx) touch-pan-y animate-slide-in items-start gap-3 rounded-lg bg-surface p-3 text-sm text-ink shadow-lg inset-ring inset-ring-border expressive:[animation-duration:280ms] depth:bg-glass depth:backdrop-blur-md depth:inset-ring-glass-line depth:shadow-lift"
                :data-id="item.id"
                :data-variant="item.variant"
                data-part="toast"
                x-on:pointerenter="$event.pointerType === 'touch' || pause(item.id)"
                x-on:pointerleave="$event.pointerType === 'touch' || resume(item.id)"
                x-on:focusin="pause(item.id, 'focus')"
                x-on:focusout="resume(item.id, 'focus')"
                x-on:keydown.escape.prevent="dismiss(item.id)"
                x-on:pointerdown="onPointerDown($event)"
                x-on:pointermove="onPointerMove($event)"
                x-on:pointerup="onPointerEnd($event, item.id)"
                x-on:pointercancel="onPointerEnd($event, item.id)"
            >
                
                <template x-if="item.variant === 'loading'">
                    <span class="m-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent text-ink-muted motion-reduce:animate-none" aria-hidden="true" data-part="icon"></span>
                </template>
                <template x-if="item.variant !== 'loading'">
                    <svg
                        class="size-5 shrink-0"
                        :class="{ 'text-info-mark': item.variant === 'info', 'text-success-mark': item.variant === 'success', 'text-warning-mark': item.variant === 'warning', 'text-danger-mark': item.variant === 'danger' }"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        data-part="icon"
                    ><path fill-rule="evenodd" clip-rule="evenodd" :d="icon(item.variant)"></path></svg>
                </template>
                <div class="min-w-0 flex-1 wrap-break-word" data-part="content" x-text="item.content"></div>
                <template x-if="item.action">
                    <button
                        type="button"
                        class="-my-1 inline-flex max-w-1/2 shrink-0 cursor-pointer rounded-md px-2 py-1 text-left font-medium text-primary-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        data-part="action"
                        x-text="item.action.label"
                        x-on:click="act(item)"
                    ></button>
                </template>
                <button
                    type="button"
                    class="-m-1 inline-flex shrink-0 cursor-pointer rounded-md p-1 text-ink-muted hover:bg-surface-hover hover:text-ink"
                    aria-label="Dismiss"
                    data-part="dismiss"
                    x-on:click="dismiss(item.id)"
                >
                    <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                </button>
            </div>
        </template>
    </div>
</div>

<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$ispaToast.info('The post is saved', 0)"> Save</button>`,"info|8":`<div x-data="ispaToast()" x-on:focusin="onFocusIn($event)" class="i-toast pointer-events-none fixed inset-x-0 top-auto bottom-0 z-2000 m-0 h-auto w-auto border-0 bg-transparent overflow-visible p-4 sm:left-auto sm:w-104 sm:max-w-full">
    
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-part="announcer" x-text="polite"></div>
    <div class="sr-only" role="alert" aria-live="assertive" aria-atomic="true" data-part="announcer" x-text="assertive"></div>
    
    <div class="flex flex-col gap-2" data-label="Messages" :role="list.length ? 'region' : null" :aria-label="list.length ? $el.dataset.label : null">
        <template x-for="item in list" :key="item.id">
            <div
                class="pointer-events-auto flex translate-x-(--dx) touch-pan-y animate-slide-in items-start gap-3 rounded-lg bg-surface p-3 text-sm text-ink shadow-lg inset-ring inset-ring-border expressive:[animation-duration:280ms] depth:bg-glass depth:backdrop-blur-md depth:inset-ring-glass-line depth:shadow-lift"
                :data-id="item.id"
                :data-variant="item.variant"
                data-part="toast"
                x-on:pointerenter="$event.pointerType === 'touch' || pause(item.id)"
                x-on:pointerleave="$event.pointerType === 'touch' || resume(item.id)"
                x-on:focusin="pause(item.id, 'focus')"
                x-on:focusout="resume(item.id, 'focus')"
                x-on:keydown.escape.prevent="dismiss(item.id)"
                x-on:pointerdown="onPointerDown($event)"
                x-on:pointermove="onPointerMove($event)"
                x-on:pointerup="onPointerEnd($event, item.id)"
                x-on:pointercancel="onPointerEnd($event, item.id)"
            >
                
                <template x-if="item.variant === 'loading'">
                    <span class="m-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent text-ink-muted motion-reduce:animate-none" aria-hidden="true" data-part="icon"></span>
                </template>
                <template x-if="item.variant !== 'loading'">
                    <svg
                        class="size-5 shrink-0"
                        :class="{ 'text-info-mark': item.variant === 'info', 'text-success-mark': item.variant === 'success', 'text-warning-mark': item.variant === 'warning', 'text-danger-mark': item.variant === 'danger' }"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        data-part="icon"
                    ><path fill-rule="evenodd" clip-rule="evenodd" :d="icon(item.variant)"></path></svg>
                </template>
                <div class="min-w-0 flex-1 wrap-break-word" data-part="content" x-text="item.content"></div>
                <template x-if="item.action">
                    <button
                        type="button"
                        class="-my-1 inline-flex max-w-1/2 shrink-0 cursor-pointer rounded-md px-2 py-1 text-left font-medium text-primary-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        data-part="action"
                        x-text="item.action.label"
                        x-on:click="act(item)"
                    ></button>
                </template>
                <button
                    type="button"
                    class="-m-1 inline-flex shrink-0 cursor-pointer rounded-md p-1 text-ink-muted hover:bg-surface-hover hover:text-ink"
                    aria-label="Dismiss"
                    data-part="dismiss"
                    x-on:click="dismiss(item.id)"
                >
                    <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                </button>
            </div>
        </template>
    </div>
</div>

<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$ispaToast.info('The post is saved', 8)"> Save</button>`,"warning|":`<div x-data="ispaToast()" x-on:focusin="onFocusIn($event)" class="i-toast pointer-events-none fixed inset-x-0 top-auto bottom-0 z-2000 m-0 h-auto w-auto border-0 bg-transparent overflow-visible p-4 sm:left-auto sm:w-104 sm:max-w-full">
    
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-part="announcer" x-text="polite"></div>
    <div class="sr-only" role="alert" aria-live="assertive" aria-atomic="true" data-part="announcer" x-text="assertive"></div>
    
    <div class="flex flex-col gap-2" data-label="Messages" :role="list.length ? 'region' : null" :aria-label="list.length ? $el.dataset.label : null">
        <template x-for="item in list" :key="item.id">
            <div
                class="pointer-events-auto flex translate-x-(--dx) touch-pan-y animate-slide-in items-start gap-3 rounded-lg bg-surface p-3 text-sm text-ink shadow-lg inset-ring inset-ring-border expressive:[animation-duration:280ms] depth:bg-glass depth:backdrop-blur-md depth:inset-ring-glass-line depth:shadow-lift"
                :data-id="item.id"
                :data-variant="item.variant"
                data-part="toast"
                x-on:pointerenter="$event.pointerType === 'touch' || pause(item.id)"
                x-on:pointerleave="$event.pointerType === 'touch' || resume(item.id)"
                x-on:focusin="pause(item.id, 'focus')"
                x-on:focusout="resume(item.id, 'focus')"
                x-on:keydown.escape.prevent="dismiss(item.id)"
                x-on:pointerdown="onPointerDown($event)"
                x-on:pointermove="onPointerMove($event)"
                x-on:pointerup="onPointerEnd($event, item.id)"
                x-on:pointercancel="onPointerEnd($event, item.id)"
            >
                
                <template x-if="item.variant === 'loading'">
                    <span class="m-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent text-ink-muted motion-reduce:animate-none" aria-hidden="true" data-part="icon"></span>
                </template>
                <template x-if="item.variant !== 'loading'">
                    <svg
                        class="size-5 shrink-0"
                        :class="{ 'text-info-mark': item.variant === 'info', 'text-success-mark': item.variant === 'success', 'text-warning-mark': item.variant === 'warning', 'text-danger-mark': item.variant === 'danger' }"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        data-part="icon"
                    ><path fill-rule="evenodd" clip-rule="evenodd" :d="icon(item.variant)"></path></svg>
                </template>
                <div class="min-w-0 flex-1 wrap-break-word" data-part="content" x-text="item.content"></div>
                <template x-if="item.action">
                    <button
                        type="button"
                        class="-my-1 inline-flex max-w-1/2 shrink-0 cursor-pointer rounded-md px-2 py-1 text-left font-medium text-primary-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        data-part="action"
                        x-text="item.action.label"
                        x-on:click="act(item)"
                    ></button>
                </template>
                <button
                    type="button"
                    class="-m-1 inline-flex shrink-0 cursor-pointer rounded-md p-1 text-ink-muted hover:bg-surface-hover hover:text-ink"
                    aria-label="Dismiss"
                    data-part="dismiss"
                    x-on:click="dismiss(item.id)"
                >
                    <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                </button>
            </div>
        </template>
    </div>
</div>

<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$ispaToast.warning('The post is saved')"> Save</button>`,"warning|0":`<div x-data="ispaToast()" x-on:focusin="onFocusIn($event)" class="i-toast pointer-events-none fixed inset-x-0 top-auto bottom-0 z-2000 m-0 h-auto w-auto border-0 bg-transparent overflow-visible p-4 sm:left-auto sm:w-104 sm:max-w-full">
    
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-part="announcer" x-text="polite"></div>
    <div class="sr-only" role="alert" aria-live="assertive" aria-atomic="true" data-part="announcer" x-text="assertive"></div>
    
    <div class="flex flex-col gap-2" data-label="Messages" :role="list.length ? 'region' : null" :aria-label="list.length ? $el.dataset.label : null">
        <template x-for="item in list" :key="item.id">
            <div
                class="pointer-events-auto flex translate-x-(--dx) touch-pan-y animate-slide-in items-start gap-3 rounded-lg bg-surface p-3 text-sm text-ink shadow-lg inset-ring inset-ring-border expressive:[animation-duration:280ms] depth:bg-glass depth:backdrop-blur-md depth:inset-ring-glass-line depth:shadow-lift"
                :data-id="item.id"
                :data-variant="item.variant"
                data-part="toast"
                x-on:pointerenter="$event.pointerType === 'touch' || pause(item.id)"
                x-on:pointerleave="$event.pointerType === 'touch' || resume(item.id)"
                x-on:focusin="pause(item.id, 'focus')"
                x-on:focusout="resume(item.id, 'focus')"
                x-on:keydown.escape.prevent="dismiss(item.id)"
                x-on:pointerdown="onPointerDown($event)"
                x-on:pointermove="onPointerMove($event)"
                x-on:pointerup="onPointerEnd($event, item.id)"
                x-on:pointercancel="onPointerEnd($event, item.id)"
            >
                
                <template x-if="item.variant === 'loading'">
                    <span class="m-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent text-ink-muted motion-reduce:animate-none" aria-hidden="true" data-part="icon"></span>
                </template>
                <template x-if="item.variant !== 'loading'">
                    <svg
                        class="size-5 shrink-0"
                        :class="{ 'text-info-mark': item.variant === 'info', 'text-success-mark': item.variant === 'success', 'text-warning-mark': item.variant === 'warning', 'text-danger-mark': item.variant === 'danger' }"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        data-part="icon"
                    ><path fill-rule="evenodd" clip-rule="evenodd" :d="icon(item.variant)"></path></svg>
                </template>
                <div class="min-w-0 flex-1 wrap-break-word" data-part="content" x-text="item.content"></div>
                <template x-if="item.action">
                    <button
                        type="button"
                        class="-my-1 inline-flex max-w-1/2 shrink-0 cursor-pointer rounded-md px-2 py-1 text-left font-medium text-primary-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        data-part="action"
                        x-text="item.action.label"
                        x-on:click="act(item)"
                    ></button>
                </template>
                <button
                    type="button"
                    class="-m-1 inline-flex shrink-0 cursor-pointer rounded-md p-1 text-ink-muted hover:bg-surface-hover hover:text-ink"
                    aria-label="Dismiss"
                    data-part="dismiss"
                    x-on:click="dismiss(item.id)"
                >
                    <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                </button>
            </div>
        </template>
    </div>
</div>

<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$ispaToast.warning('The post is saved', 0)"> Save</button>`,"warning|8":`<div x-data="ispaToast()" x-on:focusin="onFocusIn($event)" class="i-toast pointer-events-none fixed inset-x-0 top-auto bottom-0 z-2000 m-0 h-auto w-auto border-0 bg-transparent overflow-visible p-4 sm:left-auto sm:w-104 sm:max-w-full">
    
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-part="announcer" x-text="polite"></div>
    <div class="sr-only" role="alert" aria-live="assertive" aria-atomic="true" data-part="announcer" x-text="assertive"></div>
    
    <div class="flex flex-col gap-2" data-label="Messages" :role="list.length ? 'region' : null" :aria-label="list.length ? $el.dataset.label : null">
        <template x-for="item in list" :key="item.id">
            <div
                class="pointer-events-auto flex translate-x-(--dx) touch-pan-y animate-slide-in items-start gap-3 rounded-lg bg-surface p-3 text-sm text-ink shadow-lg inset-ring inset-ring-border expressive:[animation-duration:280ms] depth:bg-glass depth:backdrop-blur-md depth:inset-ring-glass-line depth:shadow-lift"
                :data-id="item.id"
                :data-variant="item.variant"
                data-part="toast"
                x-on:pointerenter="$event.pointerType === 'touch' || pause(item.id)"
                x-on:pointerleave="$event.pointerType === 'touch' || resume(item.id)"
                x-on:focusin="pause(item.id, 'focus')"
                x-on:focusout="resume(item.id, 'focus')"
                x-on:keydown.escape.prevent="dismiss(item.id)"
                x-on:pointerdown="onPointerDown($event)"
                x-on:pointermove="onPointerMove($event)"
                x-on:pointerup="onPointerEnd($event, item.id)"
                x-on:pointercancel="onPointerEnd($event, item.id)"
            >
                
                <template x-if="item.variant === 'loading'">
                    <span class="m-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent text-ink-muted motion-reduce:animate-none" aria-hidden="true" data-part="icon"></span>
                </template>
                <template x-if="item.variant !== 'loading'">
                    <svg
                        class="size-5 shrink-0"
                        :class="{ 'text-info-mark': item.variant === 'info', 'text-success-mark': item.variant === 'success', 'text-warning-mark': item.variant === 'warning', 'text-danger-mark': item.variant === 'danger' }"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        data-part="icon"
                    ><path fill-rule="evenodd" clip-rule="evenodd" :d="icon(item.variant)"></path></svg>
                </template>
                <div class="min-w-0 flex-1 wrap-break-word" data-part="content" x-text="item.content"></div>
                <template x-if="item.action">
                    <button
                        type="button"
                        class="-my-1 inline-flex max-w-1/2 shrink-0 cursor-pointer rounded-md px-2 py-1 text-left font-medium text-primary-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        data-part="action"
                        x-text="item.action.label"
                        x-on:click="act(item)"
                    ></button>
                </template>
                <button
                    type="button"
                    class="-m-1 inline-flex shrink-0 cursor-pointer rounded-md p-1 text-ink-muted hover:bg-surface-hover hover:text-ink"
                    aria-label="Dismiss"
                    data-part="dismiss"
                    x-on:click="dismiss(item.id)"
                >
                    <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                </button>
            </div>
        </template>
    </div>
</div>

<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$ispaToast.warning('The post is saved', 8)"> Save</button>`,"error|":`<div x-data="ispaToast()" x-on:focusin="onFocusIn($event)" class="i-toast pointer-events-none fixed inset-x-0 top-auto bottom-0 z-2000 m-0 h-auto w-auto border-0 bg-transparent overflow-visible p-4 sm:left-auto sm:w-104 sm:max-w-full">
    
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-part="announcer" x-text="polite"></div>
    <div class="sr-only" role="alert" aria-live="assertive" aria-atomic="true" data-part="announcer" x-text="assertive"></div>
    
    <div class="flex flex-col gap-2" data-label="Messages" :role="list.length ? 'region' : null" :aria-label="list.length ? $el.dataset.label : null">
        <template x-for="item in list" :key="item.id">
            <div
                class="pointer-events-auto flex translate-x-(--dx) touch-pan-y animate-slide-in items-start gap-3 rounded-lg bg-surface p-3 text-sm text-ink shadow-lg inset-ring inset-ring-border expressive:[animation-duration:280ms] depth:bg-glass depth:backdrop-blur-md depth:inset-ring-glass-line depth:shadow-lift"
                :data-id="item.id"
                :data-variant="item.variant"
                data-part="toast"
                x-on:pointerenter="$event.pointerType === 'touch' || pause(item.id)"
                x-on:pointerleave="$event.pointerType === 'touch' || resume(item.id)"
                x-on:focusin="pause(item.id, 'focus')"
                x-on:focusout="resume(item.id, 'focus')"
                x-on:keydown.escape.prevent="dismiss(item.id)"
                x-on:pointerdown="onPointerDown($event)"
                x-on:pointermove="onPointerMove($event)"
                x-on:pointerup="onPointerEnd($event, item.id)"
                x-on:pointercancel="onPointerEnd($event, item.id)"
            >
                
                <template x-if="item.variant === 'loading'">
                    <span class="m-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent text-ink-muted motion-reduce:animate-none" aria-hidden="true" data-part="icon"></span>
                </template>
                <template x-if="item.variant !== 'loading'">
                    <svg
                        class="size-5 shrink-0"
                        :class="{ 'text-info-mark': item.variant === 'info', 'text-success-mark': item.variant === 'success', 'text-warning-mark': item.variant === 'warning', 'text-danger-mark': item.variant === 'danger' }"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        data-part="icon"
                    ><path fill-rule="evenodd" clip-rule="evenodd" :d="icon(item.variant)"></path></svg>
                </template>
                <div class="min-w-0 flex-1 wrap-break-word" data-part="content" x-text="item.content"></div>
                <template x-if="item.action">
                    <button
                        type="button"
                        class="-my-1 inline-flex max-w-1/2 shrink-0 cursor-pointer rounded-md px-2 py-1 text-left font-medium text-primary-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        data-part="action"
                        x-text="item.action.label"
                        x-on:click="act(item)"
                    ></button>
                </template>
                <button
                    type="button"
                    class="-m-1 inline-flex shrink-0 cursor-pointer rounded-md p-1 text-ink-muted hover:bg-surface-hover hover:text-ink"
                    aria-label="Dismiss"
                    data-part="dismiss"
                    x-on:click="dismiss(item.id)"
                >
                    <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                </button>
            </div>
        </template>
    </div>
</div>

<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$ispaToast.error('The post is saved')"> Save</button>`,"error|0":`<div x-data="ispaToast()" x-on:focusin="onFocusIn($event)" class="i-toast pointer-events-none fixed inset-x-0 top-auto bottom-0 z-2000 m-0 h-auto w-auto border-0 bg-transparent overflow-visible p-4 sm:left-auto sm:w-104 sm:max-w-full">
    
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-part="announcer" x-text="polite"></div>
    <div class="sr-only" role="alert" aria-live="assertive" aria-atomic="true" data-part="announcer" x-text="assertive"></div>
    
    <div class="flex flex-col gap-2" data-label="Messages" :role="list.length ? 'region' : null" :aria-label="list.length ? $el.dataset.label : null">
        <template x-for="item in list" :key="item.id">
            <div
                class="pointer-events-auto flex translate-x-(--dx) touch-pan-y animate-slide-in items-start gap-3 rounded-lg bg-surface p-3 text-sm text-ink shadow-lg inset-ring inset-ring-border expressive:[animation-duration:280ms] depth:bg-glass depth:backdrop-blur-md depth:inset-ring-glass-line depth:shadow-lift"
                :data-id="item.id"
                :data-variant="item.variant"
                data-part="toast"
                x-on:pointerenter="$event.pointerType === 'touch' || pause(item.id)"
                x-on:pointerleave="$event.pointerType === 'touch' || resume(item.id)"
                x-on:focusin="pause(item.id, 'focus')"
                x-on:focusout="resume(item.id, 'focus')"
                x-on:keydown.escape.prevent="dismiss(item.id)"
                x-on:pointerdown="onPointerDown($event)"
                x-on:pointermove="onPointerMove($event)"
                x-on:pointerup="onPointerEnd($event, item.id)"
                x-on:pointercancel="onPointerEnd($event, item.id)"
            >
                
                <template x-if="item.variant === 'loading'">
                    <span class="m-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent text-ink-muted motion-reduce:animate-none" aria-hidden="true" data-part="icon"></span>
                </template>
                <template x-if="item.variant !== 'loading'">
                    <svg
                        class="size-5 shrink-0"
                        :class="{ 'text-info-mark': item.variant === 'info', 'text-success-mark': item.variant === 'success', 'text-warning-mark': item.variant === 'warning', 'text-danger-mark': item.variant === 'danger' }"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        data-part="icon"
                    ><path fill-rule="evenodd" clip-rule="evenodd" :d="icon(item.variant)"></path></svg>
                </template>
                <div class="min-w-0 flex-1 wrap-break-word" data-part="content" x-text="item.content"></div>
                <template x-if="item.action">
                    <button
                        type="button"
                        class="-my-1 inline-flex max-w-1/2 shrink-0 cursor-pointer rounded-md px-2 py-1 text-left font-medium text-primary-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        data-part="action"
                        x-text="item.action.label"
                        x-on:click="act(item)"
                    ></button>
                </template>
                <button
                    type="button"
                    class="-m-1 inline-flex shrink-0 cursor-pointer rounded-md p-1 text-ink-muted hover:bg-surface-hover hover:text-ink"
                    aria-label="Dismiss"
                    data-part="dismiss"
                    x-on:click="dismiss(item.id)"
                >
                    <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                </button>
            </div>
        </template>
    </div>
</div>

<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$ispaToast.error('The post is saved', 0)"> Save</button>`,"error|8":`<div x-data="ispaToast()" x-on:focusin="onFocusIn($event)" class="i-toast pointer-events-none fixed inset-x-0 top-auto bottom-0 z-2000 m-0 h-auto w-auto border-0 bg-transparent overflow-visible p-4 sm:left-auto sm:w-104 sm:max-w-full">
    
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-part="announcer" x-text="polite"></div>
    <div class="sr-only" role="alert" aria-live="assertive" aria-atomic="true" data-part="announcer" x-text="assertive"></div>
    
    <div class="flex flex-col gap-2" data-label="Messages" :role="list.length ? 'region' : null" :aria-label="list.length ? $el.dataset.label : null">
        <template x-for="item in list" :key="item.id">
            <div
                class="pointer-events-auto flex translate-x-(--dx) touch-pan-y animate-slide-in items-start gap-3 rounded-lg bg-surface p-3 text-sm text-ink shadow-lg inset-ring inset-ring-border expressive:[animation-duration:280ms] depth:bg-glass depth:backdrop-blur-md depth:inset-ring-glass-line depth:shadow-lift"
                :data-id="item.id"
                :data-variant="item.variant"
                data-part="toast"
                x-on:pointerenter="$event.pointerType === 'touch' || pause(item.id)"
                x-on:pointerleave="$event.pointerType === 'touch' || resume(item.id)"
                x-on:focusin="pause(item.id, 'focus')"
                x-on:focusout="resume(item.id, 'focus')"
                x-on:keydown.escape.prevent="dismiss(item.id)"
                x-on:pointerdown="onPointerDown($event)"
                x-on:pointermove="onPointerMove($event)"
                x-on:pointerup="onPointerEnd($event, item.id)"
                x-on:pointercancel="onPointerEnd($event, item.id)"
            >
                
                <template x-if="item.variant === 'loading'">
                    <span class="m-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent text-ink-muted motion-reduce:animate-none" aria-hidden="true" data-part="icon"></span>
                </template>
                <template x-if="item.variant !== 'loading'">
                    <svg
                        class="size-5 shrink-0"
                        :class="{ 'text-info-mark': item.variant === 'info', 'text-success-mark': item.variant === 'success', 'text-warning-mark': item.variant === 'warning', 'text-danger-mark': item.variant === 'danger' }"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        data-part="icon"
                    ><path fill-rule="evenodd" clip-rule="evenodd" :d="icon(item.variant)"></path></svg>
                </template>
                <div class="min-w-0 flex-1 wrap-break-word" data-part="content" x-text="item.content"></div>
                <template x-if="item.action">
                    <button
                        type="button"
                        class="-my-1 inline-flex max-w-1/2 shrink-0 cursor-pointer rounded-md px-2 py-1 text-left font-medium text-primary-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        data-part="action"
                        x-text="item.action.label"
                        x-on:click="act(item)"
                    ></button>
                </template>
                <button
                    type="button"
                    class="-m-1 inline-flex shrink-0 cursor-pointer rounded-md p-1 text-ink-muted hover:bg-surface-hover hover:text-ink"
                    aria-label="Dismiss"
                    data-part="dismiss"
                    x-on:click="dismiss(item.id)"
                >
                    <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                </button>
            </div>
        </template>
    </div>
</div>

<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$ispaToast.error('The post is saved', 8)"> Save</button>`,"loading|":`<div x-data="ispaToast()" x-on:focusin="onFocusIn($event)" class="i-toast pointer-events-none fixed inset-x-0 top-auto bottom-0 z-2000 m-0 h-auto w-auto border-0 bg-transparent overflow-visible p-4 sm:left-auto sm:w-104 sm:max-w-full">
    
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-part="announcer" x-text="polite"></div>
    <div class="sr-only" role="alert" aria-live="assertive" aria-atomic="true" data-part="announcer" x-text="assertive"></div>
    
    <div class="flex flex-col gap-2" data-label="Messages" :role="list.length ? 'region' : null" :aria-label="list.length ? $el.dataset.label : null">
        <template x-for="item in list" :key="item.id">
            <div
                class="pointer-events-auto flex translate-x-(--dx) touch-pan-y animate-slide-in items-start gap-3 rounded-lg bg-surface p-3 text-sm text-ink shadow-lg inset-ring inset-ring-border expressive:[animation-duration:280ms] depth:bg-glass depth:backdrop-blur-md depth:inset-ring-glass-line depth:shadow-lift"
                :data-id="item.id"
                :data-variant="item.variant"
                data-part="toast"
                x-on:pointerenter="$event.pointerType === 'touch' || pause(item.id)"
                x-on:pointerleave="$event.pointerType === 'touch' || resume(item.id)"
                x-on:focusin="pause(item.id, 'focus')"
                x-on:focusout="resume(item.id, 'focus')"
                x-on:keydown.escape.prevent="dismiss(item.id)"
                x-on:pointerdown="onPointerDown($event)"
                x-on:pointermove="onPointerMove($event)"
                x-on:pointerup="onPointerEnd($event, item.id)"
                x-on:pointercancel="onPointerEnd($event, item.id)"
            >
                
                <template x-if="item.variant === 'loading'">
                    <span class="m-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent text-ink-muted motion-reduce:animate-none" aria-hidden="true" data-part="icon"></span>
                </template>
                <template x-if="item.variant !== 'loading'">
                    <svg
                        class="size-5 shrink-0"
                        :class="{ 'text-info-mark': item.variant === 'info', 'text-success-mark': item.variant === 'success', 'text-warning-mark': item.variant === 'warning', 'text-danger-mark': item.variant === 'danger' }"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        data-part="icon"
                    ><path fill-rule="evenodd" clip-rule="evenodd" :d="icon(item.variant)"></path></svg>
                </template>
                <div class="min-w-0 flex-1 wrap-break-word" data-part="content" x-text="item.content"></div>
                <template x-if="item.action">
                    <button
                        type="button"
                        class="-my-1 inline-flex max-w-1/2 shrink-0 cursor-pointer rounded-md px-2 py-1 text-left font-medium text-primary-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        data-part="action"
                        x-text="item.action.label"
                        x-on:click="act(item)"
                    ></button>
                </template>
                <button
                    type="button"
                    class="-m-1 inline-flex shrink-0 cursor-pointer rounded-md p-1 text-ink-muted hover:bg-surface-hover hover:text-ink"
                    aria-label="Dismiss"
                    data-part="dismiss"
                    x-on:click="dismiss(item.id)"
                >
                    <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                </button>
            </div>
        </template>
    </div>
</div>

<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$ispaToast.loading('The post is saved')"> Save</button>`,"loading|0":`<div x-data="ispaToast()" x-on:focusin="onFocusIn($event)" class="i-toast pointer-events-none fixed inset-x-0 top-auto bottom-0 z-2000 m-0 h-auto w-auto border-0 bg-transparent overflow-visible p-4 sm:left-auto sm:w-104 sm:max-w-full">
    
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-part="announcer" x-text="polite"></div>
    <div class="sr-only" role="alert" aria-live="assertive" aria-atomic="true" data-part="announcer" x-text="assertive"></div>
    
    <div class="flex flex-col gap-2" data-label="Messages" :role="list.length ? 'region' : null" :aria-label="list.length ? $el.dataset.label : null">
        <template x-for="item in list" :key="item.id">
            <div
                class="pointer-events-auto flex translate-x-(--dx) touch-pan-y animate-slide-in items-start gap-3 rounded-lg bg-surface p-3 text-sm text-ink shadow-lg inset-ring inset-ring-border expressive:[animation-duration:280ms] depth:bg-glass depth:backdrop-blur-md depth:inset-ring-glass-line depth:shadow-lift"
                :data-id="item.id"
                :data-variant="item.variant"
                data-part="toast"
                x-on:pointerenter="$event.pointerType === 'touch' || pause(item.id)"
                x-on:pointerleave="$event.pointerType === 'touch' || resume(item.id)"
                x-on:focusin="pause(item.id, 'focus')"
                x-on:focusout="resume(item.id, 'focus')"
                x-on:keydown.escape.prevent="dismiss(item.id)"
                x-on:pointerdown="onPointerDown($event)"
                x-on:pointermove="onPointerMove($event)"
                x-on:pointerup="onPointerEnd($event, item.id)"
                x-on:pointercancel="onPointerEnd($event, item.id)"
            >
                
                <template x-if="item.variant === 'loading'">
                    <span class="m-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent text-ink-muted motion-reduce:animate-none" aria-hidden="true" data-part="icon"></span>
                </template>
                <template x-if="item.variant !== 'loading'">
                    <svg
                        class="size-5 shrink-0"
                        :class="{ 'text-info-mark': item.variant === 'info', 'text-success-mark': item.variant === 'success', 'text-warning-mark': item.variant === 'warning', 'text-danger-mark': item.variant === 'danger' }"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        data-part="icon"
                    ><path fill-rule="evenodd" clip-rule="evenodd" :d="icon(item.variant)"></path></svg>
                </template>
                <div class="min-w-0 flex-1 wrap-break-word" data-part="content" x-text="item.content"></div>
                <template x-if="item.action">
                    <button
                        type="button"
                        class="-my-1 inline-flex max-w-1/2 shrink-0 cursor-pointer rounded-md px-2 py-1 text-left font-medium text-primary-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        data-part="action"
                        x-text="item.action.label"
                        x-on:click="act(item)"
                    ></button>
                </template>
                <button
                    type="button"
                    class="-m-1 inline-flex shrink-0 cursor-pointer rounded-md p-1 text-ink-muted hover:bg-surface-hover hover:text-ink"
                    aria-label="Dismiss"
                    data-part="dismiss"
                    x-on:click="dismiss(item.id)"
                >
                    <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                </button>
            </div>
        </template>
    </div>
</div>

<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$ispaToast.loading('The post is saved', 0)"> Save</button>`,"loading|8":`<div x-data="ispaToast()" x-on:focusin="onFocusIn($event)" class="i-toast pointer-events-none fixed inset-x-0 top-auto bottom-0 z-2000 m-0 h-auto w-auto border-0 bg-transparent overflow-visible p-4 sm:left-auto sm:w-104 sm:max-w-full">
    
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-part="announcer" x-text="polite"></div>
    <div class="sr-only" role="alert" aria-live="assertive" aria-atomic="true" data-part="announcer" x-text="assertive"></div>
    
    <div class="flex flex-col gap-2" data-label="Messages" :role="list.length ? 'region' : null" :aria-label="list.length ? $el.dataset.label : null">
        <template x-for="item in list" :key="item.id">
            <div
                class="pointer-events-auto flex translate-x-(--dx) touch-pan-y animate-slide-in items-start gap-3 rounded-lg bg-surface p-3 text-sm text-ink shadow-lg inset-ring inset-ring-border expressive:[animation-duration:280ms] depth:bg-glass depth:backdrop-blur-md depth:inset-ring-glass-line depth:shadow-lift"
                :data-id="item.id"
                :data-variant="item.variant"
                data-part="toast"
                x-on:pointerenter="$event.pointerType === 'touch' || pause(item.id)"
                x-on:pointerleave="$event.pointerType === 'touch' || resume(item.id)"
                x-on:focusin="pause(item.id, 'focus')"
                x-on:focusout="resume(item.id, 'focus')"
                x-on:keydown.escape.prevent="dismiss(item.id)"
                x-on:pointerdown="onPointerDown($event)"
                x-on:pointermove="onPointerMove($event)"
                x-on:pointerup="onPointerEnd($event, item.id)"
                x-on:pointercancel="onPointerEnd($event, item.id)"
            >
                
                <template x-if="item.variant === 'loading'">
                    <span class="m-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent text-ink-muted motion-reduce:animate-none" aria-hidden="true" data-part="icon"></span>
                </template>
                <template x-if="item.variant !== 'loading'">
                    <svg
                        class="size-5 shrink-0"
                        :class="{ 'text-info-mark': item.variant === 'info', 'text-success-mark': item.variant === 'success', 'text-warning-mark': item.variant === 'warning', 'text-danger-mark': item.variant === 'danger' }"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        data-part="icon"
                    ><path fill-rule="evenodd" clip-rule="evenodd" :d="icon(item.variant)"></path></svg>
                </template>
                <div class="min-w-0 flex-1 wrap-break-word" data-part="content" x-text="item.content"></div>
                <template x-if="item.action">
                    <button
                        type="button"
                        class="-my-1 inline-flex max-w-1/2 shrink-0 cursor-pointer rounded-md px-2 py-1 text-left font-medium text-primary-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        data-part="action"
                        x-text="item.action.label"
                        x-on:click="act(item)"
                    ></button>
                </template>
                <button
                    type="button"
                    class="-m-1 inline-flex shrink-0 cursor-pointer rounded-md p-1 text-ink-muted hover:bg-surface-hover hover:text-ink"
                    aria-label="Dismiss"
                    data-part="dismiss"
                    x-on:click="dismiss(item.id)"
                >
                    <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                </button>
            </div>
        </template>
    </div>
</div>

<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$ispaToast.loading('The post is saved', 8)"> Save</button>`};export{e as default};