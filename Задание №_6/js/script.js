/*Задание №_6 */
let arr = [9, 8, 7, 'a', 6, 5];
arr = arr.sort((a, b) => a - b).filter(item => typeof item === 'number');
console.log(arr);

