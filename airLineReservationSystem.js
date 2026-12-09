const prompt= require('prompt-sync')();
let seats = new Array(10)
let economyCounter = 0
let firstClassCounter = 0
for(let index = 0; index < seats.length; index++){
seats[index] = false
}
console.log(seats)
let chosenSeat = 0

while(chosenSeat != -1){
chosenSeat = prompt("Please type 1 for First Class and Please type 2 for First Class or -1 to Exit: ")
if(chosenSeat == 1){
for(let index = 0; index < seats.length/2; index++){
if(index == false){
seats[index] = true
firstClassCounter++;
}else{
let option = prompt("Would you like to be placed in economy Class : Y/N")
if(option == "Y"||option == "y"){
for(let index = seats.length/2 ; index < seats.length; index++){
if(index == false){
seats[index] = true
economyCounter++;
}else if(option == "N"||option == "n"){
console.log("Next flight leaves in 3 hours")
}
}
}
}
}
if(chosenSeat == 2){
for(let index =  seats.length/2; index < seats.length; index++){
if(index == false){
seats[index] = true
economyCounter++;
}else{
let option = prompt("Would you like to be placed in economy Class : Y/N")
if(option == "Y"||option == "y"){
for(let index = seats.length/2 ; index < seats.length; index++){
if(index == false){
seats[index] = true
economyCounter++;
}
}
}else if(option == "N"||option == "n"){
console.log("Next flight leaves in 3 hours")
}
}
}

}
}
}
