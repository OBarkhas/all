function hamgiinihtoo(massiv) {
  if (massiv.length === 0) {
    return null;
    // hooson bol null butsaan
  }

  let max = massiv[0];
  for (let i = 1; i < massiv.length; i++) {
    if (massiv[i] > max) {
      max = massiv[i];
    }
  }
  return max;
}

const toonud = [1, 2, 3, 4, 5, 6, 73, 8, 9];
const result = hamgiinihtoo(toonud);
console.log(result);
