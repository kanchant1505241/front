import axios from 'axios';
import React, { useState, } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast, Toaster } from 'sonner';

const Login =()=> {

    const [email, setEmail]= useState('')
     const [password, setPassword]= useState("")


     const emailchange = (event) => {
    setEmail(event.target.value);
  };

    const passwordchange = (event) => {
    setPassword(event.target.value);
  };

const navigate= useNavigate()

   const submitHandler =async (e) => {
    try{
    e.preventDefault();

    const result= await axios.post('http://localhost:3600/auth/login',{email, password})
        console.log(result.data.data);

        if(result.status !==200){
          toast.error("error occured for login")
        }

        if(result.status==200){
           localStorage.setItem('user',JSON.stringify(result.data))
           localStorage.setItem('token',result.data.token)
           toast.success("login successfully")

           setTimeout(() =>{
              navigate('/form')
           },3000);
            

        }
      
   }

   catch(error){
    console.log(error);
    console.log("error occured to login")
   }
}



  return (

    <div className="h-[100vh] w-[100vw] flex justify-center items-center">
        <form  onSubmit={submitHandler} className="border-3 border-white rounded-[50px] gap-5 flex flex-col p-20 justify-center items-center">
      
      <label  htmlFor="email">Enter your email</label>
      <input  className='border-2 border-black rounded-lg p-2'  onChange={emailchange} type='text'/>

      <label htmlFor="">Enter your password</label>
      <input className='border-2 border-black rounded-lg p-2' onChange={passwordchange}  type="password" />
   

    <input
          type="submit"
          value="Submit"
          className="bg-blue-500 text-white rounded-lg p-2 hover:bg-blue-700 cursor-pointer"
        />

    </form>
    <Toaster/>
     </div>
  )
}

export default Login
