import { useEffect, useState } from "react"
import axios from "axios"

function Api(){
    const[frmdata,setfrmdata]=useState([])
    const[show,setshow]=useState([])
    const[edit,setedit]=useState([])
    function datainsert(e){
        const{name,value}=e.target
        setfrmdata({...frmdata,[name]:value})
    }
    function datasubmit(e){
        axios.post('http://localhost:3000/Student',frmdata)
        .then(alert('data insert '))
    }
    useEffect((e)=>{
        axios.get('http://localhost:3000/Student')
        .then(res=>{
            setshow(res.data)
        })
    })

    function del(id){
        axios.delete(`http://localhost:3000/Student/${id}`)
        .then(alert('datadelete successfully'))
    }

    function handle(e){
        const{name,value}=e.target
        setedit({...edit,[name]:value})

    }

    function finaledit(e){
        axios.put(`http://localhost:3000/Student/${edit.id}`,edit)
        .then(alert("data edit succesfully"))
    }


    return(
    <>
    <table border='2'>
        <tr>
            <th>id</th>
            <th>name</th>
            <th>city</th>
            <th>age</th>
            <th>contact</th>
            <th>delete</th>
            <th>edit</th>
        </tr>

        {
        show.map((e=>{
            return(<>
            <tr>
                <td>{e.id}</td>
                <td>{e.name}</td>
                <td>{e.city}</td>
                <td>{e.age}</td>
                <td>{e.contact}</td>
                <td><button onClick={()=>del(e.id)}>delete</button></td>
                <td><button onClick={()=>setedit(e)}>edit</button></td>
            </tr>
            </>)
        }))
        }

    </table>



<form onSubmit={datasubmit}>
    <input type="text" name="name" placeholder="name" onChange={datainsert}/>
    <input type="text" name="city" placeholder="city" onChange={datainsert}/>
    <input type="number" name="age" placeholder="age" onChange={datainsert}/>
    <input type="number" name="contact" placeholder="contact" onChange={datainsert}/>
    <input type="submit" />
</form>

<h1>edit form</h1>
<form onSubmit={finaledit}>
    <input type="text" name="name" value={edit.name} placeholder="name" onChange={handle} />
    <input type="text" name="city" value={edit.city} placeholder="city" onChange={handle} />
    <input type="number" name="age" value={edit.age} placeholder="age" onChange={handle} />
    <input type="number" name="contact" value={edit.contact} placeholder="contact" onChange={handle} />
    <input type="submit"/>
</form>
    </>
    )
}
export default Api