/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./js/moduls/class.js":
/*!****************************!*\
  !*** ./js/moduls/class.js ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _sevises_services__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../sevises/services */ "./js/sevises/services.js");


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


    // fetch('http://localhost:3001/offers', {
    //     method: 'GET',
    //     headers: { 'Content-Type': 'application/json' }
    // }).then(data=> data.json())

    (0,_sevises_services__WEBPACK_IMPORTED_MODULE_0__["default"])('http://localhost:3001/offers').then(data => {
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

    (0,_sevises_services__WEBPACK_IMPORTED_MODULE_0__["default"])('http://localhost:3001/meals').then(data => {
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

    (0,_sevises_services__WEBPACK_IMPORTED_MODULE_0__["default"])('http://localhost:3001/menu-left').then(data => {
        data.forEach((menu) => {
            const { src, alt, title, price, description } = menu
            new Menu(src, alt, title, price, description, ".menu-items-left").render()
        })
    })

    ;(0,_sevises_services__WEBPACK_IMPORTED_MODULE_0__["default"])('http://localhost:3001/menu-right').then(data => {
        data.forEach((menu) => {
            const { src, alt, title, price, description } = menu
            new Menu(src, alt, title, price, description, ".menu-items-right").render()
        })
    })
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Class);

/***/ }),

/***/ "./js/moduls/loader.js":
/*!*****************************!*\
  !*** ./js/moduls/loader.js ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
function Loader(loaderSelector) {
    const loaderWrapper = document.querySelector(loaderSelector)

    setTimeout(() => {
        loaderWrapper.style.display = "none"
    }, 1000)
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Loader);

/***/ }),

/***/ "./js/moduls/modal.js":
/*!****************************!*\
  !*** ./js/moduls/modal.js ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
function Modal(btnSelector, modalSelector, modalContentSelector) {
    const
        openModalBtns = document.querySelectorAll(btnSelector),
        modal = document.querySelector(modalSelector),
        closeModalBtn = document.querySelector('.modal__close'),
        modalContent = document.querySelector(modalContentSelector)

    function openModal() {
        modalContent.classList.add('modal-fade')
        modal.classList.add('show')
        modal.classList.add('modal-fade')
        modal.classList.remove('hide')
        document.querySelector('body').style.overflow = 'hidden'
    }

    closeModalBtn.addEventListener('click', () => {
        modal.classList.add('hide')
        modal.classList.remove('show')
        document.querySelector('body').style.overflow = ''
    })

    openModal()

    openModalBtns.forEach((btn) => {
        btn.addEventListener('click', openModal)
    })
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Modal);

/***/ }),

/***/ "./js/moduls/sliders.js":
/*!******************************!*\
  !*** ./js/moduls/sliders.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
function Sliders() {
    const slider = document.querySelectorAll('.offer__slide'),
        next = document.querySelector('.offer__slider-next'),
        prev = document.querySelector('.offer__slider-prev'),
        current = document.querySelector('#current'),
        total = document.querySelector('#total'),
        slidersWrapper = document.querySelector('.offer__slider-wrapper'),
        slidersInner = document.querySelector('.offer__slider-inner'),
        width = window.getComputedStyle(slidersWrapper).width

    let slideIndex = 1,
        offset = 0

    if (slider.length < 10) {
        total.textContent = `0${slider.length}`
        current.textContent = `0${slideIndex}`
    } else {
        total.textContent = slider.length
        current.textContent = slideIndex
    }

    slidersInner.style.width = 100 * slider.length + "%"
    slidersInner.style.display = 'flex'
    slidersInner.style.transition = 'all 1s ease'
    slidersWrapper.style.overflow = 'hidden'

    if (slider.length < 10) {
        total.textContent = `0${slider.length}`
    } else {
        total.textContent = slider.length
    }

    slider.forEach(slide => {
        slide.style.width = width
    })

    next.addEventListener('click', () => {
        if (offset === +width.replace(/\D/g, "") * (slider.length - 1)) {
            offset = 0
        } else {
            offset += +width.replace(/\D/g, "")
        }
        slidersInner.style.transform = `translateX(-${offset}px)`

        if (slideIndex === slider.length) {
            slideIndex = 1
        } else {
            slideIndex++
        }

        if (slider.length < 10) {
            current.textContent = `0${slideIndex}`
        } else {
            current.textContent = slideIndex
        }

    })

    prev.addEventListener('click', () => {
        if (offset === 0) {
            offset = +width.replace(/\D/g, "") * (slider.length - 1)
        } else {
            offset -= +width.replace(/\D/g, "")
        }
        slidersInner.style.transform = `translateX(-${offset}px)`

        if (slideIndex === 1) {
            slideIndex = slider.length
        } else {
            slideIndex--
        }

        if (slider.length < 10) {
            current.textContent = `0${slideIndex}`
        } else {
            current.textContent = slideIndex
        }
    })
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Sliders);

/***/ }),

/***/ "./js/moduls/tabs.js":
/*!***************************!*\
  !*** ./js/moduls/tabs.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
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

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Tabs);

/***/ }),

/***/ "./js/moduls/time.js":
/*!***************************!*\
  !*** ./js/moduls/time.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
function Time(deadline, selector) {
    function getTimeRemaining(endtime) {
        let days, hours, minutes, seconds
        const time = Date.parse(endtime) - Date.parse(new Date())

        if (time <= 0) {
            const block = document.querySelector(".promotion__timer"),
                open = document.querySelector(".open")
            block.style.display = "none"
            open.style.display = "flex"
        } else {
            days = Math.floor(time / (1000 * 60 * 60 * 24)),
                hours = Math.floor(time / (1000 * 60 * 60) % 24),
                minutes = Math.floor(time / (1000 * 60 * 60) % 60),
                seconds = Math.floor(time / (1000) % 60)
        }

        return {
            totalTime: time,
            days,
            hours,
            minutes,
            seconds
        }
    }

    function formatNumber(number) {
        if (number >= 0 && number < 10) {
            return `0${number}`
        } else {
            return number
        }
    }

    function setClock(selector, endtime) {
        const timer = document.querySelector(selector),
            days = timer.querySelector("#days"),
            hours = timer.querySelector("#hours"),
            minutes = timer.querySelector("#minutes"),
            seconds = timer.querySelector("#seconds"),
            timeInterval = setInterval(updateClock, 1000)

        updateClock()
        function updateClock() {
            const time = getTimeRemaining(endtime)

            days.innerHTML = formatNumber(time.days)
            hours.innerHTML = formatNumber(time.hours)
            minutes.innerHTML = formatNumber(time.minutes)
            seconds.innerHTML = formatNumber(time.seconds)

            if (time.totalTime <= 0) {
                clearInterval(timeInterval)
            }
        }
    }

    setClock(selector, deadline)
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Time);

/***/ }),

/***/ "./js/sevises/services.js":
/*!********************************!*\
  !*** ./js/sevises/services.js ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
async function getResource(URL) {
    try {
        const response = await fetch(URL)
        return await response.json()
    } catch (e) {
        console.log("Error: ", e)
    } finally{
        console.log('Final.!')
    }
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (getResource);

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!*******************!*\
  !*** ./js/app.js ***!
  \*******************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _moduls_tabs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./moduls/tabs */ "./js/moduls/tabs.js");
/* harmony import */ var _moduls_loader__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./moduls/loader */ "./js/moduls/loader.js");
/* harmony import */ var _moduls_time__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./moduls/time */ "./js/moduls/time.js");
/* harmony import */ var _moduls_modal__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./moduls/modal */ "./js/moduls/modal.js");
/* harmony import */ var _moduls_class__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./moduls/class */ "./js/moduls/class.js");
/* harmony import */ var _moduls_sliders__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./moduls/sliders */ "./js/moduls/sliders.js");

;






window.addEventListener('DOMContentLoaded', () => {
    (0,_moduls_tabs__WEBPACK_IMPORTED_MODULE_0__["default"])('.tabheader__item', '.tab_content', '.tabheader__items')
    ;(0,_moduls_loader__WEBPACK_IMPORTED_MODULE_1__["default"])(".loader-wrapper")
    ;(0,_moduls_time__WEBPACK_IMPORTED_MODULE_2__["default"])('2025-10-12', '.timer')
    ;(0,_moduls_modal__WEBPACK_IMPORTED_MODULE_3__["default"])('[data-modal]','.modal','.modal__content')
    ;(0,_moduls_class__WEBPACK_IMPORTED_MODULE_4__["default"])()
    ;(0,_moduls_sliders__WEBPACK_IMPORTED_MODULE_5__["default"])()
})

})();

/******/ })()
;
//# sourceMappingURL=bundle.js.map