import { useMemo } from "react";
import Cell from "../cell/Cell";

export const useRender = (
  values: Array<"x" | "o">,
  size: number,
  onClick: Function
) => {
  return useMemo(() => {
    const elements = [];
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        elements.push(
          <Cell
            key={`${i}${j}`}
            value={values[i * size + j]}
            i={i}
            j={j}
            onClick={onClick}
            size={size}
          />
        );
      }
    }
    return elements;
  }, [values]);
};
