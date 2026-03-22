import parseCoords from './parseCoords'

export default class Timeline {
  constructor(container) {
    this.container = container
    this.form = container.querySelector('.timeline-form')
    this.input = container.querySelector('.timeline-input')
    this.posts = container.querySelector('.timeline-posts')

    this.modal = container.querySelector('.coords-modal')
    this.coordsForm = container.querySelector('.coords-form')
    this.coordsInput = container.querySelector('.coords-input')
    this.coordsCancel = container.querySelector('.coords-cancel')
    this.coordsError = container.querySelector('.coords-error')

    this.pendingText = ''

    this.bindToDOM()
  }

  bindToDOM() {
    this.form.addEventListener('submit', e => this.onSubmit(e))
    this.coordsForm.addEventListener('submit', e => this.onCoordsSubmit(e))
    this.coordsCancel.addEventListener('click', () => this.closeModal())
  }

  async onSubmit(e) {
    e.preventDefault()

    const text = this.input.value.trim()
    if (!text)
      return

    try {
      const coords = await this.getCoords()
      this.addPost(text, coords)
      this.input.value = ''
    }
    catch {
      this.pendingText = text
      this.openModal()
    }
  }

  getCoords() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported'))
        return
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        () => reject(new Error('Permission denied')),
      )
    })
  }

  onCoordsSubmit(e) {
    e.preventDefault()

    try {
      const coords = parseCoords(this.coordsInput.value)
      this.addPost(this.pendingText, coords)

      this.pendingText = ''
      this.input.value = ''
      this.coordsInput.value = ''
      this.coordsError.textContent = ''
      this.closeModal()
    }
    catch {
      this.coordsError.textContent = 'Введите координаты в формате: 51.50851, -0.12572'
      this.coordsInput.focus()
    }
  }

  addPost(text, coords) {
    const item = document.createElement('div')
    item.className = 'post'

    const date = new Date().toLocaleString('ru-RU')
    const lat = coords.lat.toFixed(5)
    const lng = coords.lng.toFixed(5)

    item.innerHTML = `
      <div class="post-date">${date}</div>
      <div class="post-text">${this.escapeHtml(text)}</div>
      <div class="post-coords">[${lat}, ${lng}]</div>
    `

    this.posts.prepend(item)
  }

  openModal() {
    this.modal.classList.add('modal-active')
    this.coordsInput.focus()
  }

  closeModal() {
    this.modal.classList.remove('modal-active')
    this.coordsError.textContent = ''
    this.coordsInput.value = ''
  }

  escapeHtml(value) {
    const div = document.createElement('div')
    div.textContent = value
    return div.innerHTML
  }
}
