const prompt = require('prompt-sync')();
function EachStudentScore(studentNumber,quizQuantities){
let eachStudentQuiz = []
let quizes = []
let sum=0
 let counter = 0
for(let number = 1; number <= studentNumber; number++){
console.log(`--- Student ${number} ---`)
let quizQuantity = quizQuantities;
eachStudentQuiz = []
while(quizQuantity  != 0){
    let score = Number(prompt("Enter a score: "))
    if(score > 0 && score <= 100){
    eachStudentQuiz.push(score)
    quizQuantity --;
}
}
quizes.push(eachStudentQuiz)
}
let average = []
console.log("========== QUIZ GRADE REPORT ==========")
process.stdout.write("STUDENT\t")
for(let number = 1; number <= quizQuantities; number++ ){
process.stdout.write(` QZ${number} \t`)
}
process.stdout.write("AVG\t")
console.log()
for(let  number = 0; number < quizes.length; number++){
if(number < studentNumber ){
process.stdout.write(`Student ${Number(number+1)} `)
}
sum=0
counter = 0
for(let inner = 0; inner <quizQuantities; inner ++){
process.stdout.write(`${quizes[number][inner]} \t`)
sum+=quizes[number][inner]
counter++;
}
let theAverage = sum/counter
average.push(theAverage)
process.stdout.write(`${theAverage} \t`)
console.log()
}
process.stdout.write("Quiz average: ")
let bestQuiz = 0kkkh
let bestQuizIndex = 0
for(let index = 0; index < quizes.length;index++ ){
sum = 0
counter = 0

for(let inner = 0; inner <  quizQuantities; inner++){
sum+=quizes[index][inner]
counter++
}
process.stdout.write(` QZ${index+1}:`)
let theAverage = Number(sum/counter)
process.stdout.write(` ${theAverage}\t`)
if(theAverage > bestQuiz){
bestQuiz = theAverage
bestQuizIndex = index+1
}
}
console.log()
console.log(`Best quiz: Quiz ${bestQuizIndex} avg(${bestQuiz})`)
}




let studentNumber = prompt("Enter number of students: ")
let quizQuantity = prompt("Enter number of quizzes: ")
EachStudentScore(studentNumber,quizQuantity)
