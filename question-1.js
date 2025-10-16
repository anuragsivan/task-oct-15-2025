const numbers = [1, 2, 3, 4, 5]
function myMap(array, callback) {
  const result = []
  for (let i = 0; i < array.length; i++) {
    result.push(callback(array[i], i, array))
  }
  return result
}
const mapped = myMap(numbers, num => num * 2)

function myFilter(array, callback) {
  const result = []
  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      result.push(array[i])
    }
  }
  return result
}
const filtered = myFilter(numbers, num => num > 2)

function myReduce(array, callback, initialValue) {
  let accumulator = initialValue
  let startIndex = 0
  if (initialValue === undefined) {
    accumulator = array[0]
    startIndex = 1
  }
  for (let i = startIndex; i < array.length; i++) {
    accumulator = callback(accumulator, array[i], i, array)
  }
  return accumulator
}
const reduced = myReduce(numbers, (acc, num) => acc + num, 0)

console.log('myMap:', mapped)   
console.log('myFilter:', filtered)  
console.log('myReduce:', reduced)   
