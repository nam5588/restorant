function Tabs(tabsSelector, tabsContentSelector, tabsParentSelector) {
    const tabs = document.querySelectorAll(tabsSelector),
        tabContents = document.querySelectorAll(tabsContentSelector),
        tabParents = document.querySelector(tabsParentSelector)

    function HideTabsContents() {
        tabContents.forEach((tabContent) => {
            tabContent.classList.add('hide')
            tabContent.classList.remove('show')
        })
        tabs.forEach((tab) => {
            tab.classList.remove('tabheader__item_active')
        })
    }

    function ShowTabContents(index = 4) {
        tabContents[index].classList.add('show', 'fade')
        tabContents[index].classList.remove('hide')
        tabs[index].classList.add('tabheader__item_active')
    }

    HideTabsContents()
    ShowTabContents()

    tabParents.addEventListener('click', (event) => {
        const target = event.target

        if (target && target.classList.contains("tabheader__item")) {
            tabs.forEach((tab, index) => {
                if (target == tab) {
                    HideTabsContents()
                    ShowTabContents(index)
                }
            })
        }
    })
}

export default Tabs