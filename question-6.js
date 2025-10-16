let allUsers = []

async function fetchData() {
  try {
    const response = await fetch(`https://randomuser.me/api/?results=5`)
    if (!response.ok) throw new Error('Network not responding: ' + response.status)
    const data = await response.json()
    allUsers = data.results
    renderUsers(allUsers)
  } catch (error) {
    console.error('Error fetching data:', error)
  }
}

function renderUsers(users) {
  userList.innerHTML = ''
  users.forEach(user => {
    const li = document.createElement('li')
    li.classList.add('list-item')
    li.dataset.name = `${user.name.first} ${user.name.last}`.toLowerCase()
    li.innerHTML = `
      <img class="profile" src='${user.picture.thumbnail}' alt='User photo'>
      <div>
      <strong>${user.name.first} ${user.name.last}</strong> 
      <br>Email: ${user.email}
      </div>
    `
    userList.appendChild(li)
  })
}

const userList = document.getElementById('userList')
const searchButton = document.getElementById('search-button')
searchButton.addEventListener('click', ()=>{
  fetchData()
})

const filterInput = document.querySelector('.filter-user')

function filterUsers() {
  const searchTerm = filterInput.value.toLowerCase()
  const filtered = allUsers.filter(user =>
    `${user.name.first} ${user.name.last}`.toLowerCase().includes(searchTerm)
  )
  renderUsers(filtered)
}

filterInput.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter'){
    filterUsers()
  }
})

fetchData()



