
* &&
* ||
* | not
* /

let number1 = 10;
let number2 = 20;

// true && false = false
let result = !(number1 > 5 || number2 < 10)
console.log(result);

// loop while for

let counter = 0;
while(counter <= 10){
     console.log("HI");
     counter++;
}

for(let i = 0; i <= 9; i++){
    console.log("HI");
}

// array
let age = [10, 20, 30, 40, 50];
console.log(age[0]);
console.log(age[2]);

// แทนที่
age[0] = 15;
console.log(age[0]);

// ต่อ array
age.push(60);
console.log(age);

age.pop();
console.log(age);