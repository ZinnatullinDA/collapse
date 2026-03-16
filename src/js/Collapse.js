export default class Collapse {
  constructor(container) {
    this.container = container
    this.button = container.querySelector('[data-collapse-btn]')
    this.content = container.querySelector('[data-collapse-content]')

    this.onClick = this.onClick.bind(this)
    this.onTransitionEnd = this.onTransitionEnd.bind(this)

    this.isOpen = true
    this.isAnimating = false
  }

  init() {
    if (!this.container) {
      throw new Error('Container not found')
    }

    if (!this.button) {
      throw new Error('Button not found')
    }

    if (!this.content) {
      throw new Error('Content not found')
    }

    this.content.style.height = `${this.content.scrollHeight}px`

    this.button.addEventListener('click', this.onClick)
    this.content.addEventListener('transitionend', this.onTransitionEnd)
  }

  onClick(e) {
    e.preventDefault()

    if (this.isAnimating) {
      return
    }

    if (this.isOpen) {
      this.close()
    }
    else {
      this.open()
    }
  }

  open() {
    this.isAnimating = true

    this.content.classList.add('open')
    this.content.style.height = '0px'

    requestAnimationFrame(() => {
      this.content.style.height = `${this.content.scrollHeight}px`
    })
  }

  close() {
    this.isAnimating = true

    this.content.style.height = `${this.content.scrollHeight}px`

    requestAnimationFrame(() => {
      this.content.style.height = '0px'
    })
  }

  onTransitionEnd(event) {
    if (event.propertyName !== 'height') {
      return
    }

    this.isAnimating = false

    if (this.isOpen) {
      this.isOpen = false
      this.content.classList.remove('open')
    }
    else {
      this.isOpen = true
      this.content.classList.add('open')
      this.content.style.height = `${this.content.scrollHeight}px`
    }
  }
}
