/* What the offline pages do with a script: search, copy buttons, one platform for all examples of a page.
   Without it, everything can still be read. */
;(function () {
  const data = document.body.dataset
  const remember = {
    get: function () { try { return localStorage.getItem('ispa-platform') } catch { return null } },
    set: function (value) { try { localStorage.setItem('ispa-platform', value) } catch { /* a browser may refuse it on file:// */ } },
  }

  // Copy buttons.
  function copy(text) {
    function fallback() {
      const area = document.createElement('textarea')
      area.value = text
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.append(area)
      area.select()
      const done = document.execCommand('copy')
      area.remove()
      return done ? Promise.resolve() : Promise.reject(new Error('copy'))
    }
    return navigator.clipboard ? navigator.clipboard.writeText(text).catch(fallback) : fallback()
  }
  document.querySelectorAll('pre').forEach(function (pre) {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'copy'
    button.lang = document.documentElement.lang
    button.textContent = data.copy
    button.addEventListener('click', function () {
      copy(pre.textContent).then(function () {
        button.textContent = data.copied
        setTimeout(function () { button.textContent = data.copy }, 1500)
      }, function () { getSelection().selectAllChildren(pre) })
    })
    pre.before(button)
  })

  // Platforms: a choice at one example counts for the others and for the next pages.
  function choose(name) {
    document.querySelectorAll('.example').forEach(function (example) {
      const wanted = example.querySelector('[data-platform="' + name + '"]')
      if (wanted) example.querySelectorAll('details').forEach(function (item) { item.open = item === wanted })
    })
  }
  const stored = remember.get()
  if (stored && /^[a-z-]+$/.test(stored)) choose(stored)
  document.querySelectorAll('.example summary').forEach(function (summary) {
    summary.addEventListener('click', function (event) {
      const item = summary.parentElement
      if (item.open) return
      event.preventDefault()
      const before = summary.getBoundingClientRect().top
      choose(item.dataset.platform)
      remember.set(item.dataset.platform)
      // Blocks above may have changed their height: the reader stays where the click was.
      scrollBy(0, summary.getBoundingClientRect().top - before)
    })
  })

  // The list of all pages shows the current one.
  const nav = document.querySelector('.pages')
  const current = nav && nav.querySelector('[aria-current]')
  if (current && getComputedStyle(nav).overflowY === 'auto') nav.scrollTop = current.offsetTop - nav.clientHeight / 2

  // Search.
  const form = document.querySelector('.search')
  if (!form) return
  form.hidden = false
  const input = form.querySelector('input')
  const status = form.querySelector('[role=status]')
  const list = form.querySelector('ul')
  let search = null
  let loading = false

  function show() {
    const query = input.value.trim()
    list.replaceChildren()
    form.classList.toggle('open', Boolean(query))
    if (!query) { status.textContent = ''; return }
    if (!search) { status.textContent = data.loading; load(); return }
    const results = search(query, 20)
    status.textContent = results.length ? data.results.replace('{n}', results.length) : data.none + ' “' + query + '”'
    results.forEach(function (result) {
      const link = document.createElement('a')
      link.href = data.root + result.file + (result.anchor ? '#' + result.anchor : '')
      link.textContent = result.heading
      if (result.anchor) {
        const page = document.createElement('small')
        page.textContent = result.title
        link.append(' ', page)
      }
      link.addEventListener('click', close)
      const item = document.createElement('li')
      item.append(link)
      list.append(item)
    })
  }
  function load() {
    if (loading) return
    loading = true
    const script = document.createElement('script')
    script.src = data.root + 'assets/search-' + data.language + '.js'
    script.onload = function () { search = window.ispaSearch.createSearch(window.ispaSearchData); show() }
    script.onerror = function () { loading = false; status.textContent = script.src }
    document.head.append(script)
  }
  function close() { form.classList.remove('open') }
  input.addEventListener('input', show)
  input.addEventListener('focus', function () { if (input.value.trim()) form.classList.add('open') })
  form.addEventListener('submit', function (event) {
    event.preventDefault()
    const first = list.querySelector('a')
    if (first) first.click()
  })
  form.addEventListener('keydown', function (event) { if (event.key === 'Escape') { close(); input.focus(); close() } })
  document.addEventListener('click', function (event) { if (!form.contains(event.target)) close() })
})()
