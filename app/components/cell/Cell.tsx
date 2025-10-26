const Cell = ({ value, i, j, onClick, size }: { value: 'x' | 'o', i: number, j:number, onClick: Function, size: number}) => {
    return <div className="flex justify-center items-center min-w-12 border aspect-square" style={{ width: `calc(100% / ${size})`}} onClick={()=>onClick(i,j)}>{value}</div>    
}
export default Cell;
