/*Задание №_14 */
const originalArray = [];
for (let i = 0; i < 10; i++) {
  originalArray.push(Math.floor(Math.random() * 11)); // числа от 0 до 10
}

const evenNumbers = originalArray.filter(num => num % 2 === 0);
console.log('Исходный массив:', originalArray);
console.log('Чётные числа:', evenNumbers);
