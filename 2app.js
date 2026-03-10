// NUMBER METHODS

let num = 1_000_000
let myNum = 4.1

//  Rounding
console.log(Math.round(myNum)); 
console.log(Math.floor(myNum));
console.log(Math.ceil(myNum));
console.log(Math.trunc(myNum));

// round - normal yaxlitlash
// floor - pastga qarab yaxlitlash
// ceil - tepaga qarab yaxlitlash
// trunc nuqtadan keyingi qismni qirqib tashlash

// isNaN - son emasmi
// NaN - Not a Number - son emas
console.log(isNaN('abs')); // true
console.log(NaN === NaN); // false

// isFinite
console.log(isFinite('abs')); // false
console.log(isFinite(10)); // true
console.log(isFinite(Infinity)); // false

// parseInt va parseFloat
// parseInt - butun songa o'girish
console.log(parseInt('100.9inc')); // 100

// parseFloat - qoldiq, haqiqiy songa o'girish
console.log(parseFloat('100.9px')); // 100.9

let num2 = 123.456789012345
console.log(num2.toFixed(3)); // 123.457 

// random - 0 dan 1 gacha tasodifiy sonlarni qaytaradi
let randomNumber = Math.floor(Math.random() * 100) 
console.log(randomNumber);

// max va min

console.log(Math.max(1, 2, 3, 4, 5)); // eng katta sonni qaytaradi 
console.log(Math.min(1, 2, 3, 4, 5)); // eng kichik sonni qaytaradi
console.log(Math.pow(2, 3)); // darajasini qaytaradi
console.log(2 ** 3); // darajasini qaytaradi
console.log(Math.abs(-123)); // musbat qiymat qaytaradi