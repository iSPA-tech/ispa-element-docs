export const changeTab = (tabId: string, tab: number) => {
    //  Get all tab links by tab ID
    const tabLinks = document.querySelectorAll(`#${tabId} .tab-link`)
    //  Loop through the links and add the active class to the current/clicked button
    tabLinks.forEach((tabLink) => {
        tabLink.addEventListener('click', (e) => {
            e.preventDefault()
            //  Get the tab link ID
            const tabLinkId = tabLink.getAttribute('data-id')
            //  Get all tab contents by tab ID
            const tabContents = document.querySelectorAll(`#${tabId} .tab-content`)
            //  Loop through the tab contents and hide them
            tabContents.forEach((tabContent) => {
                tabContent.classList.add('hidden')
            })
            //  Show the current tab, and add an "active" class to the button that opened the tab
            const tabContent = document.querySelector(`#${tabLinkId}`)
            tabContent?.classList.remove('hidden')
            //  Get all tab links by tab ID
            const tabLinks = document.querySelectorAll(`#${tabId} .tab-link`)
            //  Loop through the tab links and remove the active class
            tabLinks.forEach((tabLink) => {
                tabLink.classList.remove('active')
            })
            //  Add an active class to the current link
            tabLink.classList.add('active')
        })
    })
}
