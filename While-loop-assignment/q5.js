const prompt = require('prompt-sync')();

let i=33
let num = 3
while(i >= 1){
    let count = i - num;
    console.log(count);
    i = count;
}