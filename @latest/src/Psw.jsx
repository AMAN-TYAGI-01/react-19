import { useState } from "react"

function Psw(){
    const[password,setpassword]=useState('*****')
    function btn(){
        let psw1=Math.random().toString(36).slice(3,8)
        setpassword(psw1)
    }
    return(
    <>
    <h1>Password done</h1>
    <h1>{password}</h1>
    <button onClick={btn}>click</button>

    
    </>)
}
export default Psw