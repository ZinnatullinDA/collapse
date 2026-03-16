import Collapse from './js/Collapse'
import './css/style.css'

document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('#collapse')

  if (!container) {
    return
  }

  const collapse = new Collapse(container)
  collapse.init()
})
