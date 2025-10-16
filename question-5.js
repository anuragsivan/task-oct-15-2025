const negativeBtn = document.getElementById('negative')
const positiveBtn = document.getElementById('positive')
const resetBtn = document.getElementById('reset')
const displayCount = document.getElementById('display-count')

let count = 0 
function updateCounter() {
  displayCount.textContent = count
  if(count > 0) displayCount.style.color = 'green'
  else if(count < 0) displayCount.style.color = 'red'
  else displayCount.style.color = 'grey'
}
positiveBtn.addEventListener('click', () => {
  if(count < 10) count++
  updateCounter()
})
negativeBtn.addEventListener('click', () => {
  if(count > -10) count--
  updateCounter()
})
resetBtn.addEventListener('click', () => {
  count = 0
  updateCounter()
})
updateCounter()
