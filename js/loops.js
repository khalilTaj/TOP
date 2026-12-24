// for loop explained on an array

const cats = ["Leopard", "Serval", "Jaguar", "Tiger", "Caracal", "Lion"];

for (const cat of cats) {
  //* here we created the const `cat` and assigend it for every value of the array `cats`
  console.log(cat);
}

// spicailty loops map() and filter()\
//* map() apply the needed changes and creat a new collection for it

function toUpper(string) {
  return string.toUpperCase();
}

const upperCats = cats.map(toUpper);
console.log(upperCats);

//* filter() is used to creat a new collection with the items that match
function lCat(cat) {
  return cat.startsWith("L");
};
const filtered = cats.filter(lCat);

console.log(filtered);

// for loop synetx
//* normally for loops will be inside a function
let counter = function(){
  for (let n = 1; n < 10 || n == 10; n++){
    //* for has 3 declarations within it for(initializer; condistion; what to do after 1 cycle aka final experssion)
    console.log(n, " times");
    };
};

console.log(counter());

// break in loops
//* the break is used to stop the loop once the desired outcome is reached
//* we will use the past counter statment for easier example 

let counter6 = function(){
  for (let n = 1; n < 10 || n == 10; n++){
    //* for has 3 declarations within it for(initializer; condistion; what to do after 1 cycle aka final experssion)
    console.log(n, " times");
    if (n == 6){
      console.log("counter reached number 6")
      break; //* break must be in the if statment 
    };
    };
};
// console.log(counter6());

// continue in loops
//* continue will keep the loop running 

let Numb = 10;

function even () {
  for (i = 1 ; i <= Numb ; i++){
    if (i % 2 === 1){
      continue; //* this skipps the odd number, it says "if you find a number that % 2 === 1 skip it and continue"
    };
    console.log(`${i} is even`);
  };
};

console.log(even());

// while loops
//* I will turn the past even function into a while loop

let I = 1;
function numberChecker (){
  while (I <= Numb){
    if (I % 2 === 0){ //* this says "if you find I % 2 === o therefore even, print it"
        console.log(`${I} is even`); 
      }
    I++;
  }
}

console.log(numberChecker())

// do while loops
//* this loop runs the code then checks if the condtion is met, if yes the code will work if not it will be idle

let count = 1;

do {
  if (count % 2 === 0){
    console.log(`${count} is even`)
  }
  count++;
} while (count <= Numb);

//* countdown game

let counting = "Count down at:";
let num = 10;

function countdown (num){
  do { // where "do" will keep doing the following stuff untill the while condistion is met
    console.log(`${counting} is ${num}`);
    num = num - 1
    } while (num > 0) // here we used `num > 0` cuz we need it to stop at 1
  console.log("Countdown is over!!!");
};

//* guest list filter

const people = [
  "Chris",
  "Anne",
  "Colin",
  "Terri",
  "Phil",
  "Lola",
  "Sam",
  "Kay",
  "Bruce",
];

function filter (){
  for (const person of people) { // this is used to check each indivdal value 
    if (person ===  "Phil" || person === "Lola") {
      console.log(`Sorry ${person} you got rejected`);
    }
    else {
      console.log(`welcome to the party ${person}`)
    }
}
}

//* short form of the `for` statment

let i = 0; // we have i already declared and assigned

for (; i < 3; i++) { // no need for "begin" //! currly barctes must stay 
  alert( i );
}

for (; i < 3;) {  //! currly barctes must stay 
  alert( i++ ); // here we added the step part in the loop itself so we leave it out in the `for()`
}

for (;;){ //! currly barctes must stay 
  // that is an infinite loop 
}

//* breaking out if multibale nested loops

for (let i = 0; i < 3; i++) {

  for (let j = 0; j < 3; j++) {

    let input = prompt(`Value at coords (${i},${j})`, ''); // adding the '' is to quite the loop once there isnt' input
  }
}

alert('Done!');

//* another way to break out of nested loops 
// here we lable the main loop so once it is broken the children will too 

nestedLoop: for (let i = 0; i < 3; i++) { //! `nestedLoop` here was used as a palceholder

  for (let j = 0; j < 3; j++) {

    let input = prompt(`Value at coords (${i},${j})`, '');

    // if an empty string or canceled, then break out of both loops
    if (!input) break nestedLoop; // can use `continue` 
  }
}

alert('Done!');