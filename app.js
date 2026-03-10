// String methods
let str = 'Text lorem ipsum';
// 1.method - tayyor funksiya
// toUpperCase() 
console.log(str.toUpperCase()); 
// 2.toLowerCase()
console.log(str.toLocaleLowerCase());
// 3.Index - 0dan boshlab hisoblaydi
console.log(str[2]);
console.log(str.indexOf('lorem'));
console.log(str.indexOf('lorem1'));
console.log(str.charAt(1));
// character

// 4. length
console.log('sherzod'.length);

// 5. slice
console.log(str.slice(5, 10));

// 6. replace
let text = 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Optio placeat amet unde voluptates! Repellendus provident rem delectus quos alias odio, porro nesciunt nihil dolores officiis quas, qui excepturi incidunt! Neque voluptatum provident enim itaque totam? Atque dolore expedita necessitatibus ipsam molestiae alias aliquid distinctio fugit modi quam, corrupti numquam qui.';


console.log(text.replaceAll('elit', 'ipsum'));

// 7. split 
let splittedText = text.split('');

// 8. join
console.log(splittedText.join(''));

