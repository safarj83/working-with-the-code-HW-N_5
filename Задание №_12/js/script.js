/*Задание №_12 */
function getWordLengths(words) {
  return words.map(word => word.length);
}

const words = ['apple', 'banana', 'cherry'];
const lengths = getWordLengths(words);
console.log(lengths);
