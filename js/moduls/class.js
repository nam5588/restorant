import getResource from "../sevises/services"

function Class() {
    class OfferMenu {
        constructor(src, alt, title, description, price, sale, parentSelector) {
            this.src = src
            this.alt = alt
            this.title = title
            this.description = description
            this.price = price
            this.sale = sale
            this.parent = document.querySelector(parentSelector)
            this.formatToUSD()
        }

        formatToUSD() {
            this.price = this.price.toLocaleString("en-US", { style: "currency", currency: "USD" })
            this.sale = this.sale.toLocaleString("en-US", { style: "currency", currency: "USD" })
        }

        render() {
            const element = document.createElement('div')

            element.innerHTML = `        
            <img src=${this.src} alt=${this.alt}>
            <div>
              <h3>${this.title}</h3>
              <p>${this.description}</p>
              <p><del>${this.price}</del> <span class="primary-text">${this.sale}</span></p>
            </div>
          `

            this.parent.append(element)
        }
    }

    getResource('http://localhost:3001/offers').then(data => {
        data.forEach((offer) => {
            const { src, alt, title, description, price, sale } = offer
            new OfferMenu(src, alt, title, description, price, sale, ".offers-items").render()
        })
    })

    class DayTime {
        constructor(src, alt, title, time, parentSelector) {
            this.src = src
            this.alt = alt
            this.title = title
            this.time = time
            this.parent = document.querySelector(parentSelector)
        }

        render() {
            const element = document.createElement('div')

            element.innerHTML = `
            <img src=${this.src} alt=${this.alt}>
            <h3>${this.title}</h3>
            <p>${this.time}</p>
            `

            this.parent.append(element)
        }
    }

    getResource('http://localhost:3001/meals').then(data => {
        data.forEach((meal) => {
            const { src, alt, title, time } = meal
            new DayTime(src, alt, title, time, ".daytime-items").render()
        })
    })

    class Menu {
        constructor(src, alt, title, price, description, parentSelector) {
            this.src = src
            this.alt = alt
            this.title = title
            this.price = price
            this.description = description
            this.parent = document.querySelector(parentSelector)
            this.formatToUSD()
        }
        formatToUSD() {
            this.price = this.price.toLocaleString("en-US", { style: "currency", currency: "USD" })
        }
        render() {
            const element = document.createElement('div')
            element.classList.add('menu-item')
            element.innerHTML = `
            <img src=${this.src} alt=${this.alt}>
              <div>
                <h3>${this.title}<span class="primary-text">${this.price}</span></h3>
                <p>${this.description}</p>
            `
            this.parent.append(element)
        }
    }

    getResource('http://localhost:3001/menu-left').then(data => {
        data.forEach((menu) => {
            const { src, alt, title, price, description } = menu
            new Menu(src, alt, title, price, description, ".menu-items-left").render()
        })
    })

    getResource('http://localhost:3001/menu-right').then(data => {
        data.forEach((menu) => {
            const { src, alt, title, price, description } = menu
            new Menu(src, alt, title, price, description, ".menu-items-right").render()
        })
    })
}

export default Class