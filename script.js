// function myFirst(callback) {
//   console.log("hello");
//   callback();
// }
// // high ordered
// function mySecond() {
//   console.log("Goodbye");
// }

// bodologo1
const nums0 = [2, 4, 6];

function multiple(a) {
  return a * a;
}
const newNums0 = nums0.map(multiple);
console.log(newNums0);

// bodlogo2
const nums2 = [1, 2, 3, 4];
// ["sondgoi", "tegsh"];
function multiple1(a) {
  if (a % 2 == 0) {
    return (a = "tegsh");
  } else {
    return (a = "sondgoi");
  }
}

const newNums1 = nums2.map(multiple1);
console.log(newNums1);

// bodlogo3
const text = ["hi", "hello", "ok"];
function multiple2(a) {
  return a + "!";
}
const newText = text.map(multiple2);
console.log(newText);

// bodlogo4

const years = [20, 25, 30];
function multiple3(a) {
  return 2025 - a;
}
const birthYear = years.map(multiple3);
console.log(birthYear);

// // bodlogo5
const words = ["hello", "world"];
function multiple4(word) {
  let newWord = ""; // new word

  for (let i = 0; i < word.length; i++) {
    const char = word[i];

    if (i === 0) {
      const upperCaseChar = char.toUpperCase();
      newWord += upperCaseChar;
    } else {
      newWord += char;
    }
  }

  return newWord;
}

const result = words.map(multiple4);

console.log(result);

// bodlogo6
const strings = ["earth", "mars", "jupiter"];
function multiple5(string) {
  return string.length;
}
const result2 = strings.map(multiple5);
console.log(result2);

// bodlogo7
const prices = ["200", "300", "400"];
function multiple6(price) {
  return (price * 1.1).toFixed(0);
}
const result3 = prices.map(multiple6);
console.log(result3);

// bodlogo8
const prices1 = [200, 300, 400];
function multiple7(price) {
  return "₮" + price;
}
const result4 = prices1.map(multiple7);
console.log(result4);

// bodlogo10
const nums3 = [2, 3, 4];
function multiple8(num) {
  return num + 1;
}
const result5 = nums3.map(multiple8);
console.log(result5);

// bodlogo9
const nums4 = [7];
function multiple9(num) {
  if (num % 2 == 0) {
    return (num = tegsh);
  } else {
    return (num = sondgoi);
  }
}
const newNums3 = nums4.map(multiple1);
console.log(newNums3);

// bodologo1
const numbers = [1, 2, 3];
let a = "";
numbers.forEach(function (numbers) {
  a += numbers + " ";
});
console.log(a);

// bodologo2
const numbers5 = [1, 2, 3, 4];
let string1 = "";
numbers5.forEach(function (element) {
  string1 += element + " ";
});
const b = string1;
let sum = 0;
const stringNum = String(string1);

for (let i = 0; i < stringNum.length; i++) {
  const n = Number(stringNum[i]);
  sum = sum + n;
}

console.log(sum);
// bodologo3
const numbers6 = [1, 6, 3, 8];
const pushNumber0 = [];
numbers6.forEach(function (number) {
  if (number > 5) {
    pushNumber0.push(number);
  }
});
console.log(pushNumber0);
// bodlogo4
const numbers7 = [1, 2, 3];
numbers7.forEach(function (number) {
  if (number % 2 == 0) {
    console.log(number, "odd");
  } else {
    console.log(number, "even");
  }
});
// bodlogo5
const pushNumber1 = [];
numbers5.forEach(function (number) {
  pushedNum = number * 2;
  pushNumber1.push(pushedNum);
});
console.log(pushNumber1);
// bodlogo6
const names = ["bold", "suren"];
names.forEach(function (name) {
  nameAdd = name + "-student";
  console.log(nameAdd);
});
// bodlogo 7
const elements = ["a", "b", "c"];
elements.forEach(function (element) {
  length = elements.length;
});
console.log(length);
//  bodolog8
const words1 = ["bat", "dorj", "amar"];
words1.forEach(function (word) {
  if (word.includes("a")) {
    console.log(word);
  }
});
//  bodolog9
const numbers8 = [3, -2, 5, -10];
numbers8.forEach(function (number) {
  if (number < 0) {
    console.log(number);
  }
});
//  bodolog10
const animals = ["dog", "cat"];
animals.forEach(function (animal) {
  ehniiUseg = animal.charAt(0);
  console.log(ehniiUseg);
});
