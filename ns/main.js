//
function sonlarniChiqar(n) {
  console.log(`\nMasala 1: 1 dan ${n} gacha sonlar:`);
  for (let i = 1; i <= n; i++) {
    console.log(i);
  }
}

//
function yigindiniHisobla(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

//
function juftSonlarniChiqar(n) {
  console.log(`\nMasala 3: 1 dan ${n} gacha juft sonlar:`);
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      console.log(i);
    }
  }
}

//
function toqSonlarYigindisi(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    if (i % 2 !== 0) {
      sum += i;
    }
  }
  return sum;
}

//
function oralikKopaytmasi(a, b) {
  let product = 1;
  //
  for (let i = a; i <= b; i++) {
    product *= i;
  }
  return product;
}

function kvadratlarniChiqar(n) {
  console.log(`\nMasala 6: 1 dan ${n} gacha sonlar kvadratlari:`);
  for (let i = 1; i <= n; i++) {
    console.log(i * i);
  }
}

function uchgaBolinganiSoni(n) {
  let count = 0;
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0) {
      count++;
    }
  }
  return count;
}

function faktorial(n) {
  if (n < 0) return "Manfiy sonlarning faktoriali mavjud emas";
  if (n === 0) return 1; // 0! = 1

  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

function oralikJuftYigindisi(a, b) {
  let sum = 0;
  for (let i = a; i <= b; i++) {
    if (i % 2 === 0) {
      sum += i;
    }
  }
  return sum;
}

function yettigaBolinganlar(n) {
  console.log(`\nMasala 10: 1 dan ${n} gacha 7 ga bo'linadiganlar:`);
  for (let i = 1; i <= n; i++) {
    if (i % 7 === 0) {
      console.log(i);
    }
  }
}

function kattasiniTop(a, b) {
  return Math.max(a, b);
  // Yoki: return a > b ? a : b;
}

function sonTuriniAniqla(n) {
  if (n > 0) {
    return "Musbat";
  } else if (n < 0) {
    return "Manfiy";
  } else {
    return "Nol";
  }
}

function juftToqAniqla(n) {
  return n % 2 === 0 ? "Juft" : "Toq";
}

function voyagaYetganmi(yosh) {
  return yosh >= 18 ? "Voyaga yetgan" : "Voyaga yetmagan";
}

function kvadratIldizi(n) {
  return Math.sqrt(n);
}

function darajaniHisobla(a, b) {
  return Math.pow(a, b);
}

function engKattasiniTopUchta(a, b, c) {
  return Math.max(a, b, c);
}

function celsiusToFahrenheit(c) {
  // Formula: F = C * 9/5 + 32
  return c * (9 / 5) + 32;
}

function maxsusHisoblash(n) {
  if (n % 2 === 0) {
    return n / 2;
  } else {
    return n * 3;
  }
}

function yigindiRekursiya(n) {
  if (n === 1) {
    return 1;
  }

  return n + yigindiRekursiya(n - 1);
}
