/*Задание №_7 */

const arr = [9, 8, 7, 6, 5];
const userInput = prompt('Угадайте число:');
const guessedNumber = parseInt(userInput, 10);

if (arr.includes(guessedNumber)) {
  alert('Угадал');
} else {
  alert('Не угадал');
}
