"use client";
import { useEffect, useMemo, useState } from "react";
import Cell from "../cell/Cell";
import { useGameLogic } from "./functions";
import { useRender } from "./render";
const Board = ({ size }: {size: number}) => {
  const { onClick, values } = useGameLogic(size);
  console.log(size)
  const cells = useRender(values,size,onClick)
  return <div className="flex flex-wrap max-w-96">{cells}</div>;
};

export default Board;
