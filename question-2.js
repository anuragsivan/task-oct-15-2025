function wordBreak(str){
  str = prompt("Enter the word")
for (let i = 0; i < str.length; i++) {
  console.log(str.slice(0, i + 1));
}
for (let i = 1; i < str.length; i++) {
  console.log(str.slice(i));
}
}
wordBreak()



