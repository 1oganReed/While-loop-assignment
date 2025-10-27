const prompt = require('prompt-sync')();

let i = 100;
let num = 7
let sum = 0
while (i>=0){
    console.log(i);
    sum = i - num
    i = sum
}