function hamgiinihtoo(massiv) {
  let max = massiv[0];
  for (let i = 1; i < massiv.length; i++) {
    if (massiv[i] < max) {
      max = massiv[i];
    }
  }
  return max;
}

const toonud = [1, 2, -1, 0];
const result = hamgiinihtoo(toonud);
console.log(result);
