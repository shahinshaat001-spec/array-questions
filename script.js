//1



function LargestNumber(arr) {
  let largest = arr[0]; 
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
}
const numbers = [3, 7, 1, 8];
console.log(LargestNumber(numbers));



//2


function SmallestNumber(arr) {
  let smallest = arr[0]; 
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < smallest) {
      smallest = arr[i];
    }
  }
  return smallest;
}

const num = [9, 2, 5, 1];
console.log(SmallestNumber(num));


//3


function sortArray(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] > arr[j]) {
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }
  }
  return arr;
}


const num1 = [4, 2, 8, 1];
console.log( sortArray(num1));



//4





function sortArray(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] < arr[j]) {
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }
  }
  return arr;
}
const num2 = [4, 2, 8, 1];
console.log( sortArray(num2));


//5


let num3 = [10, 4, 6, 3, 8];

for (let i = 0; i < num3.length; i++) {
  for (let j = i + 1; j < num3.length; j++) {
    if (num3[i] > num3[j]) {
      let temp = num3[i];
      num3[i] = num3[j];
      num3[j] = temp;
    }
  }
}

let secondSmallest = num3[1];
let secondLargest = num3[num3.length - 2];

console.log( secondSmallest);
console.log(secondLargest);



//6


let num4 = [5, 2, 7, 8];

for (let i = 0; i < num4.length; i++) {
  if (num4[i] % 2 === 0) {
    num4[i] = 0; 
  } else {
    num4[i] = 1; 
  }
}

console.log( num4);
