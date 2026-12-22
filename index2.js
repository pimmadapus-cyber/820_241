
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

// ลบ array
age.pop();
console.log(age);

let ages = [30, 10, 20, 50, 40];
ages.sort();
console.log(ages);

let names = ["John", "Milk", "Jane"];
console.log(name_list);

name_list.push("peter");
console.log(name_list);

console.log(name_list.length);
console.log(name_list[0]);

// object
let age1 = 20;
let name1 = "John";
let grade1 = "A";
let age2 = 21;
let name2 = "Jane";
let grade2 = "B";

let student1 = [{
    age: 20,
    name: "John",
    grade: "A"
  },{
    age: 21,
    name: "Jane",
    grade: "B"
  }];

for(let i = 0; i < student1.length; i++) {
    console.log(student1.age);
    console.log(student1.name);
    console.log(student1.grade);
}

student1.push({
    age: 22,
    name: "Milk",
    grade: "C"
  });

// array + object
let scores = 50;
let grade = '';

function calculateGrade(scores) {
    if(scores >= 90) {
        grade = 'A';
    } else if(scores >= 80) {
        grade = 'B';
    } else if(scores >= 70) {
        grade = 'C';
    } else if(scores >= 60) {
        grade = 'D';
    } else {
        grade = 'F';
    }
    return grade;
}

let grade1 = calculateGrade(scores);
console.log(`score: ${scores}, grade: ${grade1}`);

let score2 = [85, 75, 65, 55];
for(let i = 0; i < score2.length; i++) {
    console.log('Score', score2[1]);
}

score2.forEach((s) => {
    console.log('Score', s)
});

score2 = score2.map((s) => {
    return s * 5;
});
console.log('Doubled, Scores:', score2);