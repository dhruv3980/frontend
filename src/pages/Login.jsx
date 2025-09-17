import React, { useState } from 'react'

const Login = () => {
    const[state, setState] = useState('Sign Up');
    const[name,setName] = useState('');
    const[email, setEmail] = useState('');
    const[password, setPassword] = useState('');

    const onSubmitHandler=async(e)=>{
      e.preventDefault();
      alert("this functionality not abailable this is make to see how routing work in react")

    }


  return (
    <form className='min-h-[80vh] flex  items-center ' onSubmit={onSubmitHandler} >
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border-rounded rounded-xl text-zinc-600 text-sm  shadow-lg '>
        <p className=' text-2xl font-semibold'>{state==="Sign Up" ? `Create Account`: `Login`}</p>

        <p className='text-xl '> Please {state==="Sign Up"? `Sign up`: `Login`} to book appoitment</p>

       {
         state==="Sign Up"  &&  <div className='w-full'>
          <label htmlFor="name">Full Name</label> <br />
          <input className='border border-zinc-300 rounded w-full p-2 mt-1' onChange={(e)=> setName(e.target.value)} type="text" id='name' value={name} required />
        </div>
       }
       

        <div className='w-full'>
          <label htmlFor="Email">Email</label> <br />
          <input className='border border-zinc-300 rounded w-full p-2 mt-1' onChange={(e)=> setEmail(e.target.value)} type="text" id='Email' value={email}  required/>
        </div>


          <div className='w-full'>
          <label htmlFor="Password">Password</label> <br />
          <input className='border border-zinc-300 rounded w-full p-2 mt-1' onChange={(e)=> setPassword(e.target.value)} type="password" id='Password' value={password} required />
        </div>

        <button className='bg-[#5f6FFF] text-white w-full py-2 rounded-md text-base'>{state=="Sign Up" ? `Create Account` : `Login`}</button>

        {
          state==='Sign Up'?
          <p >Already have an account?  &nbsp;
            <span onClick={(e)=>setState('Login')} className='text-[#5F6fff] underline cursor-pointer'>
              Login here
          </span>
          </p>: 
          <p>Create an new account? &nbsp;
            <span onClick={()=> setState('Sign Up')} className='text-[#5F6fff] underline cursor-pointer'>click here</span>
            </p>
        }
      </div>
    </form>
  )
}

export default Login
