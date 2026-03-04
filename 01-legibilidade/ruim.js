function f(d) {
  let r = 0;
  for (let i = 0; i < d.length; i++) {
    r += d[i] * 1.1;
  }
  return r;
}

function p(u, q) {
  let t = u * q;
  return t - (t * 0.05);
}

let x = [100, 200, 300];
let y = f(x);
console.log(y);
console.log(p(50, 3));
