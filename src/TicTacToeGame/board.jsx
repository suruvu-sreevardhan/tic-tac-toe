import {useState} from 'react';
import Square from './square.jsx'


const Board=()=> {

    const [state, setState]=useState(Array(9).fill(null))
    const [isXTurn, setXTurn]=useState(true);
    const [winner, setWinner]=useState()

    const handleClick=(index)=> {
        if (state[index]!==null) {
            return;
        }

        const copyState=[...state]
        copyState[index]=isXTurn?"X":"0"
        setState(copyState)

        const gameWinner=checkWinner(copyState)

        if(gameWinner) {
            setWinner(gameWinner)
        }
        else {
            setXTurn(!isXTurn)
        }

        
    }

    const winningCombinations=[
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6]
        ]

    const checkWinner=(board)=> {
        for(let combo of winningCombinations) {
            const [a,b,c]=combo;
            if(board[a] && board[a]===board[b] && board[a]===board[c]) {
                return board[a];
            }
        }
        return null;
    }

    const resetBoard=()=> {
        setState(Array(9).fill(null))
    }

    return (
        checkWinner(state)?<div style={{height:'100vh',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',fontSize:'30px',fontWeight:'bold'}}>
            <h1>{winner} is the winner. {winner==='X'?'0':'X'} better luck next time😂</h1>
            <button style={{height:'40px',width:'300px',fontSize:'22px',borderRadius:'10px',backgroundColor:'black', color:'white'}} onClick={resetBoard}>Reset the board</button>
            </div>:
        <div className='board-container'>
            <h3>It's your turn {isXTurn?'X':'0'}. Make it fast 😴😪</h3>
            <div className="square-main-container">
                <Square handleClick={()=>handleClick(0)} value={state[0]} />
                <Square handleClick={()=>handleClick(1)}  value={state[1]}/>
                <Square handleClick={()=>handleClick(2)} value={state[2]} />
            </div>

            <div className="square-main-container">
                <Square handleClick={()=>handleClick(3)} value={state[3]} />
                <Square handleClick={()=>handleClick(4)} value={state[4]} />
                <Square handleClick={()=>handleClick(5)}  value={state[5]}/>
            </div>

            <div className="square-main-container">
                <Square handleClick={()=>handleClick(6)} value={state[6]} />
                <Square handleClick={()=>handleClick(7)} value={state[7]} />
                <Square handleClick={()=>handleClick(8)} value={state[8]} />
            </div>
        </div>
    )
}

export default Board;