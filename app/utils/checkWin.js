const checkWinHorizontal = (size,values) => {
  for (let i = 0; i < size; i++) {
    let flag = true;
    for (let j = 1; j < size; j++) {
      const current = values[i * size + j];
      const previous = values[i * size + j - 1];
      if (!current || !previous) flag = false;
      if (current !== previous) flag = false;
    }
    if (flag === true) return true;
  }
  return false;
};
const checkWinVertical = (size,values) => {
  for (let i = 0; i < size; i++) {
    let flag = true;
    for (let j = 1; j < size; j++) {
      const current = values[j * size + i];
      const previous = values[(j - 1) * size + i];
      if (!current || !previous) flag = false;
      if (current !== previous) flag = false;
    }
    if (flag === true) return true;
  }
  return false;
};
const checkWinDiag = (size,values) => {
  let flag = true;
  for (let i = 1; i < size; i++) {
    const current = values[i * size + i];
    const prev = values[(i - 1) * size + i - 1];
    if (!current || !prev) flag = false;
    if (current !== prev) flag = false;
  }
  if (flag === true) return true;
  flag = true;
  for (let i = 1; i < size; i++) {
    const j = size - 1 - i;
    const current = values[i * size + j];
    const prev = values[(i - 1) * size + j + 1];
    if (!current || !prev) flag = false;
    if (current !== prev) flag = false;
  }
  return flag;
};
export const checkWin = (turn, size,values, setValues) => {
  const prevTurn = turn === "x" ? "o" : "x";
  if (checkWinHorizontal(size,values) === true) {
    alert(`${prevTurn} wins`);
    clearBoard(setValues);
  }
  if (checkWinVertical(size,values) === true) {
    alert(`${prevTurn} wins`);
    clearBoard(setValues);
  }
  if (checkWinDiag(size,values) === true) {
    alert(`${prevTurn} wins`);
    clearBoard(setValues);
  }
};

const clearBoard = (setValues) => {
  setValues([]);
};
