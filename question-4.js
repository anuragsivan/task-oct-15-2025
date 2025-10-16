let todoList = JSON.parse(localStorage.getItem('items-added')) || []
let showPending=false

const input = document.getElementById('item-input')
const addBtn = document.getElementById('add-btn')
const toggleBtn = document.getElementById('toggle-pending')
const ul = document.getElementById('list-items')

function saveAndRender() {
  localStorage.setItem('items-added', JSON.stringify(todoList))
  ul.innerHTML = ''
  todoList.forEach((item, index) => {
    if(showPending && item.done) return
    const li = document.createElement('li')
    li.textContent = item.name
    if(item.done) li.classList.add('done')
    li.addEventListener('click', () => {
      item.done = !item.done
      saveAndRender()
    })
    ul.appendChild(li)
  })
}

addBtn.addEventListener('click', () => {
  const name = input.value
  if(name) {
    todoList.push({name, done: false})
    input.value = ''
    saveAndRender()
  }
})

toggleBtn.addEventListener('click', () => {
  showPending = !showPending
  toggleBtn.textContent = showPending ? 'Show All' : 'Show Only Pending'
  saveAndRender()
})

input.addEventListener('keydown', (e) => {
  if(e.key === 'Enter') addBtn.click()
})
saveAndRender()
