"use strict"
import Tabs from "./moduls/tabs"
import Loader from "./moduls/loader"
import Time from "./moduls/time"
import Modal from "./moduls/modal"
import Class from "./moduls/class"
import Sliders from "./moduls/sliders"

window.addEventListener('DOMContentLoaded', () => {
    Tabs('.tabheader__item', '.tab_content', '.tabheader__items')
    Loader(".loader-wrapper")
    Time('2025-10-12', '.timer')
    Modal('[data-modal]','.modal','.modal__content')
    Class()
    Sliders()
})
