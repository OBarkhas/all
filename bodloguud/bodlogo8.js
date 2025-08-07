function nemeh(n) {
  let niilber = 0;
  for (let i = 1; i <= n; i++) {
    niilber += i;
  }
  return niilber;
}

const hariu = nemeh(8);
console.log(hariu);
