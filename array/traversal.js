let arr = [ 9, 33, 46, 5, 16, 27, 8];

//  Problem -1: Print all elements..
for(let i=0; i<arr.length; i++){
    console.log(arr[i]); // Output: 9 33 46 5 16 27 8
}

// Problem-2: Print elements in reverse order.
for(let i=arr.length -1; i>=0; i--) {
    console.log(arr[i]); // Output: 8 27 16 5 46 33 9
}

// Problem-3: Print even and odd numbers in separate arrays. And also print the count of even and odd numbers.
let evenNumbers = [];
let oddNumbers = [];
for(let i=0; i<arr.length; i++) {
    if(arr[i] % 2 === 0) {
        evenNumbers.push(arr[i]);
    } else {
        oddNumbers.push(arr[i]);
    }
}
console.log("Even numbers:", evenNumbers, "Odd numbers:", oddNumbers); // Output: Even numbers: [46, 16, 8] Odd numbers: [9, 33, 5, 27]

// Problem-4: Print positive numbers.
let positiveNumbers = [];
let negativeNumbers = [];
for(let i=0; i<arr.length; i++) {
    if(arr[i] > 0) {
        positiveNumbers.push(arr[i]);
    } else {
        negativeNumbers.push(arr[i]);
    }
}
console.log("Positive numbers:", positiveNumbers); // Output: [9, 33, 46, 5, 16, 27, 8]
console.log("Negative numbers:", negativeNumbers); // Output: []

// Problem-5 : Print elements greater than 10 in to an array.
let elementsGreaterThan10 = [];
for(let i=0; i<arr.length; i++) {
    if(arr[i] >10 ) {
        elementsGreaterThan10.push(arr[i]);
    }
}
console.log("Elements greater than 10:", elementsGreaterThan10); // Output: [33, 46, 16, 27]

// Problem-6: Print elements divisible by 5.
let elementsDivisibleBy5 = [];
for(let i=0; i<arr.length; i++) {
    if(arr[i] % 5 === 0) {
        elementsDivisibleBy5.push(arr[i]);
    }
}
console.log("Elements divisible by 5:", elementsDivisibleBy5); // Output: [5]