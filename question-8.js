const words = ['god','care','dog','acer','cat','race']
let anagremArray = []
words.forEach(word=>{
    let item = word.split('').sort().join('')
    if (!anagremArray[item]){
        anagremArray[item] = []
    }
    anagremArray[item].push(word)
})
let sortedArray = Object.values(anagremArray)

console.log(sortedArray)

