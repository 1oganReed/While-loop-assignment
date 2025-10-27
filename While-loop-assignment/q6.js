const prompt = require('prompt-sync')();

let i=1
let sum=0
while(i <= 25){
    sum = i + sum;
    console.log(sum)
    i+=2
}
console.log("The sum of odd numbers from 1-25 is " + sum)