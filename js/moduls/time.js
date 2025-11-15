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

export default Time