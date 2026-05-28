/*Задание №_11 */
function getSquares(numbers) {
  return numbers.map(num => num ** 2);
}

const inputArray = [1, 2, 3, 4, 5];
const squares = getSquares(inputArray);
console.log(squares);

