const prompt= require('prompt-sync')();
let seats = new Array(10).fill(false)

for(let bookedSeat = 0; bookedSeat < seats.length;bookedSeat++){
let chosenSeat = Number(prompt("Please type 1 for First Class and Please type 2 for First Class: "))
if(chosenSeat == 1){
for(let firstClass = 0; firstClass < seats.length/2;firstClass++){
if(seats[firstClass] == false){
seats[firstClass] = true
break
}else{
let option = prompt("Would you like to be placed in economy Class : Y/N")
if(option == "Y"||option == "y"){
for(let index = seats.length/2 ; index < seats.length; index++){
if(seats[index] == false){
seats[index] = true
}else if(option == "N"||option == "n"){
console.log("Next flight leaves in 3 hours")
}
}
}
}
}
}else if(chosenSeat == 2){
for(let economicClass =  seats.length/2; economicClass < seats.length; economicClass++){
if(seats[economicClass] == false){
seats[economicClass] = true
}else{
let option = prompt("Would you like to be placed in First Class : Y/N")
if(option == "Y"||option == "y"){
for(let index = seats.length/2 ; index < seats.length; index++){
if(seats[index]== false){
seats[index] = true
break
}
}
}else if(option == "N"||option == "n"){
console.log("Next flight leaves in 3 hours")
}
}
}
}
}
