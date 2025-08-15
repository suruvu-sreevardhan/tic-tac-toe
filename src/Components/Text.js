import {useState, useEffect} from 'react';


const Text= ()=> {
    const [currState, changeState] = useState("Helllo");
    setTimeout(()=> {
        changeState("Me")
    },1000)

    

    return (
        <>
            <h1> {currState} with Nunna</h1>
        </>
    )   
}

export default Text