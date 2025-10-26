import { checkWin } from "@/app/utils/checkWin";
import { useEffect, useState } from "react";

export const useGameLogic = (size=3) => {
  const [values, setValues] = useState < Array<"x" | "o">>([]);
  const [turn, setTurn] = useState<"x" | "o">("x");
  const [xCells, setXCells] = useState<Array<[number, number]>>([]);
  const [yCells, setYCells] = useState<Array<[number, number]>>([]);
  useEffect(() => {
    checkWin(turn, size,values,setValues);
  }, [values]);
  const onClick = (i: number, j: number) => {
    if (values[i * size + j]) return;
    const newValues = [...values];
    newValues[i * size + j] = turn;
    if (turn === "x") {
      setTurn("o");
      const newXCells = [...xCells];
      newXCells.push([i, j]);
      setXCells(newXCells);
    }
    if (turn === "o") {
      setTurn("x");
      const newYCells = [...yCells];
      newYCells.push([i, j]);
      setXCells(newYCells);
    }
    setValues(newValues);
  };
  return {onClick,values};
};
