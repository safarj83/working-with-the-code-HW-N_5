/*Задание №_15 */
const randomArray = [];
for (let i = 0; i < 6; i++) {
  randomArray.push(Math.floor(Math.random() * 10) + 1); // числа от 1 до 10
}

const sum = randomArray.reduce((acc, num) => acc + num, 0);
const average = sum / randomArray.length;
console.log('Массив:', randomArray);
console.log('Среднее арифметическое:', average);

