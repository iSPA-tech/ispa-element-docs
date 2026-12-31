var e=[`vue`,`react`,`blade`],t=e=>({vue:{name:e},react:{name:e},blade:{name:e}}),n=e=>({absent:!0,...e&&{note:e}}),r=(e,n={})=>({id:e,values:[!1,!0],in:{...t(e),...n}}),i=(e,n={})=>({id:e,values:[!0,!1],in:{...t(e),...n}}),a=e=>{let t={name:e,map:{true:!0,false:!1}};return{id:e,values:[``,`true`,`false`],in:{vue:t,react:t,blade:t}}},o=(e,n,r={})=>({id:e,values:n,in:{...t(e),...r}}),s=o(`size`,[`base`,`xs`,`sm`,`md`,`lg`]),c=o(`status`,[``,`error`,`warning`]),l=(e,t,n)=>`<script setup lang="ts">
import { ${e} } from '@ispa-tech/element-vue'
${t?`${t}
`:``}<\/script>

<template>
${n}
</template>
`,u=(e,t,n,r=``)=>`import '@ispa-tech/element-css/tokens.css'
${t.split(` `).map(e=>`import '@ispa-tech/element-css/${e}.css'
`).join(``)}import { ${e} } from '@ispa-tech/element-react'
${r.includes(`useState`)||n.includes(`useState`)?`import { useState } from 'react'
`:``}${r?`
${r}
`:``}
export default function Example() {
${n}
}
`,d=[{id:`button`,title:`Button`,place:`center`,controls:[o(`variant`,[`default`,`primary`,`ghost`,`success`,`warning`,`danger`,`info`,`link`,`text`,`dashed`,`solid-green`,`outline-green`],{react:{name:`variant`,without:[`solid-green`,`outline-green`]}}),s,r(`disabled`),r(`loading`),r(`glow`,{react:n()})],code:{vue:({attrs:e})=>l(`IButton`,``,`  <IButton${e}>Save</IButton>`),react:({attrs:e})=>u(`IButton`,`button`,`  return <IButton${e}>Save</IButton>`),blade:({attrs:e})=>`<x-ispa::button${e}>Save</x-ispa::button>
`}},{id:`input`,title:`Input`,place:`center`,controls:[o(`type`,[`text`,`password`,`search`,`email`,`number`]),s,c,r(`disabled`),r(`allowClear`)],code:{vue:({attrs:e})=>l(`IInput`,`import { ref } from 'vue'

const name = ref('')`,`  <label for="name">Name</label>
  <IInput id="name" v-model="name" placeholder="Ada Lovelace"${e} />`),react:({attrs:e})=>u(`IInput`,`input`,`  const [name, setName] = useState('')
  return (
    <>
      <label htmlFor="name">Name</label>
      <IInput id="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Ada Lovelace"${e} />
    </>
  )`),blade:({attrs:e})=>`<label for="name">Name</label>
<x-ispa::input id="name" name="name" placeholder="Ada Lovelace"${e} />
`}},{id:`select`,title:`Select`,place:`top`,controls:[o(`mode`,[``,`multiple`,`tags`],{react:{name:`multiple`,map:{multiple:!0},without:[`tags`],note:"Several values. There is no mode for typed values (`tags`)."}}),s,c,r(`disabled`),r(`loading`)],code:{vue:({attrs:e})=>l(`ISelect`,`import { ref } from 'vue'

const city = ref()
const cities = [
  { value: 'hue', label: 'Hue' },
  { value: 'hanoi', label: 'Hanoi' },
  { value: 'dalat', label: 'Da Lat' },
]`,`  <ISelect v-model="city" :options="cities" placeholder="Choose a city" aria-label="City"${e} />`),react:({attrs:e})=>u(`ISelect`,`select`,`  return <ISelect options={cities} placeholder="Choose a city" aria-label="City"${e} />`,`const cities = [
  { value: 'hue', label: 'Hue' },
  { value: 'hanoi', label: 'Hanoi' },
  { value: 'dalat', label: 'Da Lat' },
]`),blade:({attrs:e})=>`@php
    $cities = [
        ['value' => 'hue', 'label' => 'Hue'],
        ['value' => 'hanoi', 'label' => 'Hanoi'],
        ['value' => 'dalat', 'label' => 'Da Lat'],
    ];
@endphp

<x-ispa::select name="city" :options="$cities" placeholder="Choose a city" aria-label="City"${e} />
`}},{id:`checkbox`,title:`Checkbox`,place:`center`,controls:[r(`indeterminate`),r(`disabled`)],code:{vue:({attrs:e})=>l(`ICheckbox`,`import { ref } from 'vue'

const agreed = ref(false)`,`  <ICheckbox v-model="agreed"${e}>I agree to the terms</ICheckbox>`),react:({attrs:e})=>u(`ICheckbox`,`checkbox`,`  const [agreed, setAgreed] = useState(false)
  return (
    <ICheckbox checked={agreed} onChange={(event) => setAgreed(event.target.checked)}${e}>
      I agree to the terms
    </ICheckbox>
  )`),blade:({attrs:e})=>`<x-ispa::checkbox name="terms"${e}>I agree to the terms</x-ispa::checkbox>
`}},{id:`switch`,title:`Switch`,place:`center`,controls:[o(`colorOn`,[`success`,`default`,`secondary`,`primary`,`warning`,`danger`,`info`]),o(`size`,[`default`,`small`,`big`]),r(`disabled`),r(`loading`),r(`showIcon`)],code:{vue:({attrs:e})=>l(`ISwitch`,`import { ref } from 'vue'

const on = ref(true)`,`  <ISwitch v-model="on" title="Two-step sign-in"${e} />`),react:({attrs:e})=>u(`ISwitch`,`switch`,`  const [on, setOn] = useState(true)
  return <ISwitch value={on} onChange={setOn} title="Two-step sign-in"${e} />`),blade:({attrs:e})=>`<x-ispa::switch name="two_step" :model-value="true" title="Two-step sign-in"${e} />
`}},{id:`tag`,title:`Tag`,place:`center`,controls:[o(`color`,[`default`,`success`,`processing`,`warning`,`error`,`magenta`,`volcano`,`gold`,`lime`,`cyan`,`geekblue`,`purple`]),r(`closable`),i(`bordered`)],code:{vue:({attrs:e})=>l(`ITag`,``,`  <ITag${e}>Published</ITag>`),react:({attrs:e})=>u(`ITag`,`tag`,`  return <ITag${e}>Published</ITag>`),blade:({attrs:e})=>`<x-ispa::tag${e}>Published</x-ispa::tag>
`}},{id:`alert`,title:`Alert`,place:`center`,controls:[o(`variant`,[`default`,`info`,`success`,`warning`,`danger`]),r(`accent`),r(`dismissible`),i(`showIcon`)],code:{vue:({attrs:e})=>l(`IAlert`,``,`  <IAlert title="The import has finished"${e}>42 contacts were added.</IAlert>`),react:({attrs:e})=>u(`IAlert`,`alert`,`  return (
    <IAlert title="The import has finished"${e}>
      42 contacts were added.
    </IAlert>
  )`),blade:({attrs:e})=>`<x-ispa::alert title="The import has finished"${e}>42 contacts were added.</x-ispa::alert>
`}},{id:`modal`,title:`Modal`,place:`dialog`,controls:[o(`okType`,[`primary`,`danger`,`default`]),r(`centered`),r(`fullscreen`,{react:n()}),r(`confirmLoading`,{react:n(`Return a promise; there is no prop.`)}),i(`closable`),i(`maskClosable`)],code:{vue:({attrs:e})=>l(`IButton, IModal`,`import { ref } from 'vue'

const open = ref(false)`,`  <IButton @click="open = true">Rename</IButton>
  <IModal v-model="open" title="Rename the tag" ok-text="Save" @ok="open = false"${e}>
    <p>The new name is shown at once.</p>
  </IModal>`),react:({attrs:e})=>u(`IButton, IModal`,`button modal`,`  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <IButton onClick={() => setOpen(true)}>Rename</IButton>
      <IModal open={open} title="Rename the tag" okText="Save" onOk={close} onClose={close}${e}>
        <p>The new name is shown at once.</p>
      </IModal>
    </>
  )`),blade:({attrs:e})=>`<x-ispa::button x-data x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })">Rename</x-ispa::button>

<x-ispa::modal id="rename" title="Rename the tag" ok-text="Save"${e}>
    <p>The new name is shown at once.</p>
</x-ispa::modal>
`}},{id:`drawer`,title:`Drawer`,place:`dialog`,controls:[o(`placement`,[`right`,`left`,`top`,`bottom`]),i(`closable`),i(`maskClosable`),r(`destroyOnClose`,{blade:n()})],code:{vue:({attrs:e})=>l(`IButton, IDrawer`,`import { ref } from 'vue'

const open = ref(false)`,`  <IButton @click="open = true">Edit post</IButton>
  <IDrawer v-model="open" title="Edit post"${e}>
    <p>The page behind waits.</p>
  </IDrawer>`),react:({attrs:e})=>u(`IButton, IDrawer`,`button drawer`,`  const [open, setOpen] = useState(false)
  return (
    <>
      <IButton onClick={() => setOpen(true)}>Edit post</IButton>
      <IDrawer open={open} title="Edit post" onClose={() => setOpen(false)}${e}>
        <p>The page behind waits.</p>
      </IDrawer>
    </>
  )`),blade:({attrs:e})=>`<x-ispa::button x-data x-on:click="$dispatch('ispa-dialog-open', { id: 'edit' })">Edit post</x-ispa::button>

<x-ispa::drawer id="edit" title="Edit post"${e}>
    <p>The page behind waits.</p>
</x-ispa::drawer>
`}},{id:`table`,title:`Table`,place:`fill`,controls:[o(`size`,[`large`,`middle`,`small`]),r(`loading`),r(`rowSelection`,{vue:{name:`rowSelection`,map:{true:{}}},react:{name:`rowSelection`,map:{true:{}},note:`Checkboxes only, with these two fields.`},blade:{name:`rowSelection`,map:{true:{}},note:"A form posts the keys under `row-selection-name`."}}),i(`showHeader`,{react:n()})],code:{vue:({attrs:e})=>l(`ITable`,`
const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name' },
  { key: 'role', title: 'Role', dataIndex: 'role' },
]
const people = [
  { id: 1, name: 'Ada', role: 'Editor' },
  { id: 2, name: 'Grace', role: 'Owner' },
  { id: 3, name: 'Linus', role: 'Reader' },
]`,`  <ITable :columns="columns" :data-source="people" row-key="id" :pagination="false"${e} />`),react:({attrs:e})=>u(`ITable`,`table`,`  return <ITable columns={columns} dataSource={people} rowKey="id" pagination={false}${e} />`,`const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name' },
  { key: 'role', title: 'Role', dataIndex: 'role' },
]
const people = [
  { id: 1, name: 'Ada', role: 'Editor' },
  { id: 2, name: 'Grace', role: 'Owner' },
  { id: 3, name: 'Linus', role: 'Reader' },
]`),blade:({attrs:e})=>`@php
    $columns = [
        ['key' => 'name', 'title' => 'Name', 'dataIndex' => 'name'],
        ['key' => 'role', 'title' => 'Role', 'dataIndex' => 'role'],
    ];
    $people = [
        ['id' => 1, 'name' => 'Ada', 'role' => 'Editor'],
        ['id' => 2, 'name' => 'Grace', 'role' => 'Owner'],
        ['id' => 3, 'name' => 'Linus', 'role' => 'Reader'],
    ];
@endphp

<x-ispa::table :columns="$columns" :data-source="$people" row-key="id" :pagination="false"${e} />
`}},{id:`pagination`,title:`Pagination`,place:`center`,controls:[o(`size`,[`base`,`xs`]),r(`disabled`),r(`simple`),r(`showLessItems`),a(`showSizeChanger`)],code:{vue:({attrs:e})=>l(`IPagination`,`import { ref } from 'vue'

const page = ref(2)`,`  <IPagination v-model="page" :total="90"${e} />`),react:({attrs:e})=>u(`IPagination`,`pagination`,`  const [page, setPage] = useState(2)
  return <IPagination current={page} total={90} onChange={(next) => setPage(next)}${e} />`),blade:({attrs:e})=>`<x-ispa::pagination :model-value="2" :total="90"${e} />
`}},{id:`date-picker`,title:`Date picker`,place:`top`,controls:[o(`picker`,[`date`,`week`,`month`,`quarter`,`year`]),s,c,r(`disabled`)],code:{vue:({attrs:e})=>l(`IDatePicker`,`import { ref } from 'vue'

const due = ref('2026-12-14')`,`  <IDatePicker v-model="due" value-format="YYYY-MM-DD" aria-label="Due date"${e} />`),react:({attrs:e})=>u(`IDatePicker`,`picker picker-panel picker-calendar picker-cell date-picker`,`  const [due, setDue] = useState<Date | null>(new Date(2026, 11, 14))
  return <IDatePicker value={due} onChange={setDue} aria-label="Due date"${e} />`),blade:({attrs:e})=>`<x-ispa::date-picker name="due" model-value="2026-12-14" aria-label="Due date"${e} />
`}},{id:`form-item`,title:`Form item`,place:`center`,controls:[o(`validateStatus`,[``,`error`,`warning`,`success`,`validating`],{react:{name:`status`,without:[`validating`],note:"There is no `validating`."}}),r(`required`),o(`labelSpacing`,[`default`,`tight`,`none`],{react:n()})],code:{vue:({attrs:e})=>l(`IFormItem, IInput`,``,`  <IFormItem label="Name" html-for="name" help="As on the card"${e}>
    <IInput id="name" />
  </IFormItem>`),react:({attrs:e})=>u(`IFormItem, IInput`,`form-item input`,`  return (
    <IFormItem label="Name" help="As on the card"${e}>
      <IInput />
    </IFormItem>
  )`),blade:({attrs:e})=>`<x-ispa::form-item label="Name" html-for="name" help="As on the card"${e}>
    <x-ispa::input id="name" name="name" />
</x-ispa::form-item>
`}},{id:`toast`,title:`Toast`,place:`dialog`,controls:[o(`message`,[`success`,`info`,`warning`,`error`,`loading`],{blade:{name:`$ispaToast`}}),o(`duration`,[``,`0`,`8`],{vue:{name:`duration`,map:{0:0,8:8}},react:{name:`duration`,map:{0:0,8:8}},blade:{name:`duration`,map:{0:0,8:8}}})],code:{vue:({pick:e})=>l(`IButton, IToast, message`,``,`  <!-- Once, near the root of the application. -->
  <IToast />
  <IButton @click="message${e(`message`,e=>`.${e??`success`}`,`[(p.message ?? 'success') as 'success']`)}('The post is saved'${e(`duration`,e=>e===void 0?``:`, ${e}`,`, p.duration`)})">Save</IButton>`),react:({pick:e})=>u(`IButton, IToast, message`,`button toast`,`  return (
    <>
      {/* Once, near the root of the application. */}
      <IToast />
      <IButton onClick={() => message${e(`message`,e=>`.${e??`success`}`,`[(p.message ?? 'success') as 'success']`)}('The post is saved'${e(`duration`,e=>e===void 0?``:`, ${e}`,`, p.duration`)})}>Save</IButton>
    </>
  )`),blade:({pick:e})=>`{{-- Once, in the layout. --}}
<x-ispa::toast />

<x-ispa::button x-data x-on:click="$ispaToast.${e(`message`,e=>`${e??`success`}`,``)}('The post is saved'${e(`duration`,e=>e===void 0?``:`, ${e}`,``)})">Save</x-ispa::button>
`},notes:{blade:{status:`unverified`,note:`no example of this package is run by a test`}}},{id:`confirm`,title:`Confirm`,place:`dialog`,controls:[o(`okType`,[`primary`,`danger`],{blade:{name:`x-ispa-confirm.danger`}}),o(`type`,[`confirm`,`info`,`success`,`warning`,`error`],{blade:n()}),i(`okCancel`,{blade:n()})],code:{vue:({options:e})=>l(`confirm, IButton, IConfirm`,`import { ref } from 'vue'

const posts = ref(3)
const remove = () =>
  confirm({ title: 'Delete this post?', content: 'It cannot be restored.', okText: 'Delete', onOk: () => (posts.value -= 1)${e} })`,`  <!-- Once, near the root of the application. -->
  <IConfirm />
  <IButton @click="remove">Delete a post</IButton>
  <p>Posts: {{ posts }}</p>`),react:({options:e})=>u(`confirm, IButton, IConfirm`,`button confirm`,`  const [posts, setPosts] = useState(3)
  const remove = () =>
    confirm({ title: 'Delete this post?', content: 'It cannot be restored.', okText: 'Delete', onOk: () => setPosts((all) => all - 1)${e} })
  return (
    <>
      {/* Once, near the root of the application. */}
      <IConfirm />
      <IButton onClick={remove}>Delete a post</IButton>
      <p>Posts: {posts}</p>
    </>
  )`),blade:({pick:e})=>`<form method="post" action="/posts/3/delete">
    @csrf
    <x-ispa::button native-type="submit" x-data x-ispa-confirm${e(`okType`,e=>e===`danger`?`.danger`:``,``)}="'Delete this post?'">Delete the post</x-ispa::button>
</form>
`},notes:{blade:{status:`missing`,note:`no packages/blade view confirm.blade.php; the Alpine plugin has x-ispa-confirm, $ispaConfirm`}}}],f=e=>d.find(t=>t.id===e),p=e=>`absent`in e;function m(e,t,n){return Object.fromEntries(e.controls.map(e=>{let r=n[e.id]??e.values[0];return[e.id,e.values.includes(r)&&function(e,t,n){let r=e.in[t];return n===e.values[0]||!p(r)&&!r.without?.includes(String(n))}(e,t,r)?r:e.values[0]]}))}var h=(e,t)=>{let n=m(e,`blade`,t);return e.controls.map(e=>String(n[e.id])).join(`|`)},g=`grid min-h-dvh place-content-center gap-2 p-6`,_={center:g,dialog:g,top:`mx-auto grid w-full max-w-80 content-start gap-2 p-6`,fill:`mx-auto w-full max-w-2xl p-6`};function v(t,n){let r=document.getElementById(`app`),i=i=>{let a={...function(t){let n=f(t.get(`component`)??``)??d[0],r=e.find(e=>e===t.get(`framework`))??`vue`,i=Object.fromEntries(n.controls.map(e=>[e.id,e.values.find(n=>String(n)===t.get(e.id))??e.values[0]])),a=t.get(`theme`);return{component:n,framework:r,values:i,theme:a===`light`||a===`dark`?a:null}}(i),framework:t};document.documentElement.classList.toggle(`dark`,a.theme===`dark`),r.className=_[a.component.place],n(a,function(e,t,n){let r=m(e,t,n);return Object.fromEntries(e.controls.flatMap(e=>{let n=e.in[t],i=r[e.id];return p(n)||i===e.values[0]?[]:[[n.name,n.map?n.map[String(i)]:i]]}))}(a.component,t,a.values))};addEventListener(`message`,e=>{e.origin===location.origin&&e.source===parent&&typeof e.data?.playground==`string`&&i(new URLSearchParams(e.data.playground))}),addEventListener(`submit`,e=>e.preventDefault()),i(new URLSearchParams(location.search))}var y=({component:e,values:t})=>[e.id,t.mode,t.picker].join(`|`),b=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),x={},S={},C=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},w=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/showcase/playground/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return C(x,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?S[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:b,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete S[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(S[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},T=(e,t,n)=>w(e,t,n).then(e=>e?.());export{h as a,v as i,T as n,y as r,w as t};