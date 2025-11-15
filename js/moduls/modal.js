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

export default Modal