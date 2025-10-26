import Cell from "../cell/Cell";

const Board = (size=3) => {
    const [values, setValues] = useState([]);
    const elements = [];
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            elements.push(<Cell value={values[i*size + j]} />)
        }
    }
    return <div>
        {elements}
    </div>
}

export default Board;
