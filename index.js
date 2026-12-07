// equilateral triangle
for (let i = 0; i < 5; i++) {
  let triangle = "";
  let spaces = "";
  for (let j = 5; j > i; j--) {
    spaces += " ";
  }
  for (let k = 0; k <= i; k++) {
    triangle += "* ";
  }
  console.log(spaces + triangle);
}

// inverted right triangle
for (let x = 5; x > 0; x--) {
  let triangle = "";
  for (let y = x; y > 0; y--) {
    triangle += "*";
  }
  console.log(triangle);
}

// square
for (let x = 0; x < 5; x++) {
  let square = "";
  for (let y = 0; y < 5; y++) {
    if (x === 0 || x === 4 || y === 0 || y === 4) {
      square += "* ";
    } else {
      square += "  ";
    }
  }
  console.log(square);
}

// checkbox
for (let x = 0; x < 5; x++) {
  let square = "";
  for (let y = 0; y < 5; y++) {
    if ((x === 1 && y === 2) || (x === 2 && y === 1) || (x === 2 && y === 3) || (x === 3 && y === 2)) {
      square += "  ";
    } else {
      square += "* ";
    }
  }
  console.log(square);
}
