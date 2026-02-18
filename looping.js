//   Q-1:Print numbers from 1 to 10, but skip numbers divisible by 3

for (let i = 1; i <= 10; i++) {
  if (i % 3 === 0) {
    continue;
  }
  console.log(i);
}


// Q-2 :Print even numbers between 1 and 20
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}


// Q-3:Print numbers from 10 to 1 using while loop 

let i = 10;

while (i >= 1) {
  console.log(i);
  i--;
}

//  Q-4: Find the sum of numbers from 1 to 50
let sum = 0;

for (let i = 1; i <= 50; i++) {
  sum += i;
}

console.log("Sum:", sum);


// Q-5:Print multiplication table of 5
for (let i = 1; i <= 10; i++) {
  console.log(`5 x ${i} = ${5 * i}`);
}

// Q-6:Count how many numbers between 1 and 100 are divisible by 7


let count = 0;

for (let i = 1; i <= 100; i++) {
  if (i % 7 === 0) {
    count++;
  }
}

console.log("Count:", count);

// Q-7: Print all characters of a string using loop

let str = "JavaScript";

for (let i = 0; i < str.length; i++) {
  console.log(str[i]);
}
 
//  Q-8: Find the largest number in an array
let numbers = [10, 45, 78, 23, 89, 12];
let largest = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    largest = numbers[i];
  }
}

console.log("Largest:", largest);
 
// Q-9: Reverse a number using while loop

let num = 1234;
let reversed = 0;

while (num > 0) {
  let digit = num % 10;
  reversed = reversed * 10 + digit;
  num = Math.floor(num / 10);
}

console.log("Reversed:", reversed);


// Q-10 :Check if a number is prime

let number = 29;
let isPrime = true;

if (number <= 1) {
  isPrime = false;
} else {
  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) {
      isPrime = false;
      break;
    }
  }
}

if (isPrime) {
  console.log(number + " is Prime");
} else {
  console.log(number + " is Not Prime");
}
