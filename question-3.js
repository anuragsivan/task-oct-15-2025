const students = [
  { name: "Alice", marks: 42 },
  { name: "Bob", marks: 67 },
  { name: "Charlie", marks: 35 },
];
const result = students.map(student =>{
  let status
  switch (true){
    case (student.marks >= 50): status = "Pass"
      break;
    default:
      status = "Fail"
  }
  return { name: student.name, status }
})
console.log(result)
