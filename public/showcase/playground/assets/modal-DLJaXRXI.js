var e={"primary|false|false|false|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary hover:bg-primary-hover inset-ring-transparent h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px depth:shadow-soft depth:hover:shadow-lift forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"primary|false|false|false|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary hover:bg-primary-hover inset-ring-transparent h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px depth:shadow-soft depth:hover:shadow-lift forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"primary|false|false|false|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary hover:bg-primary-hover inset-ring-transparent h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px depth:shadow-soft depth:hover:shadow-lift forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"primary|false|false|false|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary hover:bg-primary-hover inset-ring-transparent h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px depth:shadow-soft depth:hover:shadow-lift forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"primary|false|false|true|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary inset-ring-transparent h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"primary|false|false|true|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary inset-ring-transparent h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"primary|false|false|true|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary inset-ring-transparent h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"primary|false|false|true|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary inset-ring-transparent h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"primary|false|true|false|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary hover:bg-primary-hover inset-ring-transparent h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px depth:shadow-soft depth:hover:shadow-lift forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"primary|false|true|false|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary hover:bg-primary-hover inset-ring-transparent h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px depth:shadow-soft depth:hover:shadow-lift forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"primary|false|true|false|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary hover:bg-primary-hover inset-ring-transparent h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px depth:shadow-soft depth:hover:shadow-lift forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"primary|false|true|false|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary hover:bg-primary-hover inset-ring-transparent h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px depth:shadow-soft depth:hover:shadow-lift forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"primary|false|true|true|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary inset-ring-transparent h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"primary|false|true|true|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary inset-ring-transparent h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"primary|false|true|true|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary inset-ring-transparent h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"primary|false|true|true|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary inset-ring-transparent h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"primary|true|false|false|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary hover:bg-primary-hover inset-ring-transparent h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px depth:shadow-soft depth:hover:shadow-lift forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"primary|true|false|false|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary hover:bg-primary-hover inset-ring-transparent h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px depth:shadow-soft depth:hover:shadow-lift forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"primary|true|false|false|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary hover:bg-primary-hover inset-ring-transparent h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px depth:shadow-soft depth:hover:shadow-lift forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"primary|true|false|false|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary hover:bg-primary-hover inset-ring-transparent h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px depth:shadow-soft depth:hover:shadow-lift forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"primary|true|false|true|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary inset-ring-transparent h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"primary|true|false|true|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary inset-ring-transparent h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"primary|true|false|true|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary inset-ring-transparent h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"primary|true|false|true|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary inset-ring-transparent h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"primary|true|true|false|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary hover:bg-primary-hover inset-ring-transparent h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px depth:shadow-soft depth:hover:shadow-lift forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"primary|true|true|false|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary hover:bg-primary-hover inset-ring-transparent h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px depth:shadow-soft depth:hover:shadow-lift forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"primary|true|true|false|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary hover:bg-primary-hover inset-ring-transparent h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px depth:shadow-soft depth:hover:shadow-lift forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"primary|true|true|false|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary hover:bg-primary-hover inset-ring-transparent h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px depth:shadow-soft depth:hover:shadow-lift forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"primary|true|true|true|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary inset-ring-transparent h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"primary|true|true|true|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary inset-ring-transparent h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"primary|true|true|true|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary inset-ring-transparent h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"primary|true|true|true|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-primary text-on-primary inset-ring-transparent h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"danger|false|false|false|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-danger-ink inset-ring-danger hover:bg-danger-soft h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"danger|false|false|false|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-danger-ink inset-ring-danger hover:bg-danger-soft h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"danger|false|false|false|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-danger-ink inset-ring-danger hover:bg-danger-soft h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"danger|false|false|false|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-danger-ink inset-ring-danger hover:bg-danger-soft h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"danger|false|false|true|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"danger|false|false|true|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"danger|false|false|true|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"danger|false|false|true|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"danger|false|true|false|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-danger-ink inset-ring-danger hover:bg-danger-soft h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"danger|false|true|false|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-danger-ink inset-ring-danger hover:bg-danger-soft h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"danger|false|true|false|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-danger-ink inset-ring-danger hover:bg-danger-soft h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"danger|false|true|false|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-danger-ink inset-ring-danger hover:bg-danger-soft h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"danger|false|true|true|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"danger|false|true|true|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"danger|false|true|true|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"danger|false|true|true|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"danger|true|false|false|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-danger-ink inset-ring-danger hover:bg-danger-soft h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"danger|true|false|false|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-danger-ink inset-ring-danger hover:bg-danger-soft h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"danger|true|false|false|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-danger-ink inset-ring-danger hover:bg-danger-soft h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"danger|true|false|false|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-danger-ink inset-ring-danger hover:bg-danger-soft h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"danger|true|false|true|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"danger|true|false|true|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"danger|true|false|true|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"danger|true|false|true|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"danger|true|true|false|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-danger-ink inset-ring-danger hover:bg-danger-soft h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"danger|true|true|false|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-danger-ink inset-ring-danger hover:bg-danger-soft h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"danger|true|true|false|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-danger-ink inset-ring-danger hover:bg-danger-soft h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"danger|true|true|false|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-danger-ink inset-ring-danger hover:bg-danger-soft h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"danger|true|true|true|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"danger|true|true|true|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"danger|true|true|true|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"danger|true|true|true|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"default|false|false|false|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"default|false|false|false|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"default|false|false|false|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"default|false|false|false|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"default|false|false|true|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"default|false|false|true|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"default|false|false|true|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"default|false|false|true|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-start px-4 pt-[100px] pb-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"default|false|true|false|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"default|false|true|false|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"default|false|true|false|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"default|false|true|false|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"default|false|true|true|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"default|false|true|true|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"default|false|true|true|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"default|false|true|true|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"default|true|false|false|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"default|true|false|false|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"default|true|false|false|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"default|true|false|false|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"default|true|false|true|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"default|true|false|true|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"default|true|false|true|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"default|true|false|true|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center items-center px-4 py-6" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] max-w-[calc(100vw-32px)] rounded-lg"
                 style="width: 520px"                 data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word " data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"default|true|true|false|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"default|true|true|false|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                                                x-bind:disabled="waiting"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"default|true|true|false|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"default|true|true|false|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="cancel" x-bind:disabled="waiting" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true" data-part="spinner" hidden x-bind:hidden="!waiting"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"default|true|true|true|true|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"default|true|true|true|true|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                                    <button
                        type="button"
                        class="absolute end-[17px] top-[17px] flex size-[22px] items-center justify-center rounded-sm text-ink-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-ink motion-reduce:transition-none"
                        aria-label="Close"
                        data-part="close"
                         disabled                         x-bind:disabled="true"
                        x-on:click="cancel($event)"
                    >
                        <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
                    </button>
                            </div>
        </div>
    </div>
</dialog>`,"default|true|true|true|false|true":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:true})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`,"default|true|true|true|false|false":`<button type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink inset-ring-border-strong hover:bg-surface-hover h-8 px-3 text-sm rounded-md expressive:active:scale-[.97] expressive:active:duration-120 expressive:hover:-translate-y-px forced-colors:border forced-colors:border-[ButtonText]" x-data="" x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })"> Rename</button>

<dialog
    id="rename" x-data="ispaDialog({&quot;event&quot;:&quot;cancel&quot;,&quot;keyboard&quot;:true,&quot;maskClosable&quot;:false})" x-on:cancel="onCancel($event)" x-on:mousedown="onMousedown($event)" x-on:click="onClick($event)" x-on:ispa-dialog-open.window="onRequest($event, true)" x-on:ispa-dialog-close.window="onRequest($event, false)" class="i-modal fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-black/45 p-0 text-ink open:animate-fade-in expressive:open:[animation-duration:200ms]"
    data-part="root"
     aria-labelledby="rename-title"     >
    <div class="h-full overflow-y-auto" data-mask data-part="wrap">
        <div class="flex min-h-full justify-center h-full items-stretch" data-mask data-part="layout">
            <div
                class="i-modal__panel relative min-w-0 bg-surface px-6 py-5 text-sm leading-[1.5715] text-ink shadow-lg forced-colors:border forced-colors:border-[CanvasText] expressive:animate-pop-in expressive:[animation-duration:220ms] flex h-full w-screen max-w-none flex-col rounded-none"
                                data-part="panel"
            >
                                    <div class="mb-2 shrink-0" data-part="header">
                        <h2 id="rename-title" class="m-0 text-base leading-normal font-semibold wrap-break-word text-ink" data-part="title">Rename the tag</h2>
                    </div>
                                <div class="wrap-break-word min-h-0 flex-1 overflow-y-scroll" data-part="body"><p>The new name is shown at once.</p></div>
                                    <div class="mt-3 flex shrink-0 justify-end gap-2" data-part="footer">
                                                    <button aria-disabled="true" type="button" disabled="disabled" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:outline-[GrayText] forced-colors:text-[GrayText]" data-part="cancel" x-bind:disabled="true" x-bind:class="waiting && 'pointer-events-none select-none opacity-40 cursor-not-allowed! forced-colors:opacity-100 forced-colors:border-[GrayText] forced-colors:text-[GrayText]'" x-on:click="cancel($event)"> Cancel</button>
                            <button aria-busy="true" aria-disabled="true" type="button" class="inline-flex items-center justify-center gap-1.5 font-semibold inset-ring transition-all bg-surface text-ink-faint inset-ring-border h-8 px-3 text-sm rounded-md forced-colors:border forced-colors:border-[ButtonText] select-none opacity-40 cursor-not-allowed!" data-part="ok" x-bind:class="waiting && 'select-none opacity-40 cursor-not-allowed!'" x-on:click="ok($event)"> <span class="i-button__icon h-3 w-3 rounded-full border-2 border-current border-r-transparent animate-spin motion-reduce:animate-none forced-colors:border-r-[ButtonFace]" aria-hidden="true"></span>Save</button>
                                            </div>
                                
                            </div>
        </div>
    </div>
</dialog>`};export{e as default};