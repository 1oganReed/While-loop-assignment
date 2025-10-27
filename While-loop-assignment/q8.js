const prompt = require('prompt-sync')();

let i = 4
let num = 4
let sum = 0
while(i <= 50){
    console.log(i);
    sum = i + num;
    i = sum;  
}