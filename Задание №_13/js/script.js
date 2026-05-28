/*Задание №_13 */
function getNegativeNumbers(numbers) {
  return numbers.filter(num => num < 0);
}

const numbers = [1, -2, 3, -4, 5, -6];
const negativeNumbers = getNegativeNumbers(numbers);
console.log(negativeNumbers);
