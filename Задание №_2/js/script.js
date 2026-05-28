const arr = [1, 5, 4, 10, 0, 3];
let index = -1;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === 4) {
    index = i;
    break;
  }
}

console.log(index);




