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

export default Sliders