import axios from "axios";
import { useEffect, useState } from "react";

function Form() {
const[name , setName] = useState('')
const[age , setAge] = useState(0)
useEffect(() => {
  
  return () => {
    console.log("jaja");
    
  };
}, []);



  const userName = (e , data)=>{
    e.preventDefault();
    setName(e.target.value)
    
  }
  const userAge = (e , data)=>{
    e.preventDefault();
    setAge(e.target.value)
    
  }
  const onSubmit = async (e)=>{
    e.preventDefault()
    console.log(name);
    console.log(age);
    
    
    const response = await axios.post("http://localhost:8080/" , {
      name : name,
      age : age
    });
    console.log(response);
    
  }

  return (
    <>
      <form>
        <input aria-label="name" onChange={userName}></input>
        <input aria-label="age" type="number" onChange={userAge}></input>
        <button type="submit" onClick={onSubmit}>Submit</button>
      </form>
    </>
  );
}

export default Form;
