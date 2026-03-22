import Timeline from './js/Timeline'
import './css/style.css'

document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.timeline')
  void new Timeline(container)
})
