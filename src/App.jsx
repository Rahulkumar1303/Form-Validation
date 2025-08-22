import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import './App.css'
import User from './components/User';

const App = () => {
    const [formData, setFormData] = useState({
            fullName:"",
            email:"",
            password:"",
            confirmpassword:""
    })

    const [error, setError] = useState("")
    const [user, setUser] = useState([])

    const handleChange=(e)=>{
       
        const {name,value}=e.target
        setFormData((prevData)=>({
             ...prevData,
             [name]:value
        }))

    }

    const notify = () => toast("Form Submitted");

    const submitHandler=(e)=>{
        e.preventDefault()

        if(formData.password.length<8){
            setError("Pasword must be 9 characters long")
            return;
        }

        if(formData.password !=formData.confirmpassword){
           setError("Password and confirm Password are not same")
           return;
        }

        if(!/[!@#$%^&*()<>,."]/.test(formData.password)){
          setError("password must contain any special character")
          return;
        }

        if(!/[A-Z]/.test(formData.password)){
            setError("password must contain any Capital Letter")
            return;
        }


        setUser((prevUsers)=>[
            ...prevUsers,{
                fullName:formData.fullName,
                email:formData.email,
                password:formData.password
            }
        ])

        
        setError("")
        setFormData({
            fullName:"",
            email:"",
            password:"",
            confirmpassword:""
        })

        toast('Login Successfully ✅', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
           
            });
       
           
    }
  return (
    
   <>
    <div className='h-screen flex items-center justify-center'>
        <div className='bg-white rounded-xl p-6 w-96'>
            <h2 className='text-2xl  font-bold mb-4 text-grey-800 text-center'>Create an Account</h2>
            <form onSubmit={(e)=>{
                submitHandler(e)
            }} className='flex flex-col items-center gap-2'>
                <input className='w-full border-2 border-black px-3 py-1 rounded text-xl' type="text" placeholder='Enter Name Here'
                required
                name='fullName'
                value={formData.fullName} 
                onChange={handleChange}/>
                <input className='w-full border-2 border-black px-3 py-1 rounded text-xl' type="email" placeholder='Enter your Email'
                 required
                 name='email'
                 value={formData.email} 
                 onChange={handleChange} />
                <input className='w-full border-2 border-black px-3 py-1 rounded text-xl' type="password" placeholder='Enter Password'
                 required
                 name='password'
                 value={formData.password} 
                 onChange={handleChange} />
                <input className='w-full border-2 border-black px-3 py-1 rounded text-xl' type="password" placeholder='confirm Password' 
                 required
                 name='confirmpassword'
                 value={formData.confirmpassword} 
                 onChange={handleChange}/>
                {error &&(
                    <p className='text-red-600 font-medium text-sm text-center '>{error}</p>
                )}
                <button  className='text-xl py-2 px-4 text-white  rounded  bg-emerald-600 font-semibold mt-5 w-full'>Submit</button>
               
            </form>
             <ToastContainer>

             </ToastContainer>
             
        </div>
    </div>
    {user.map(function(elem,idx){
                return <User key={idx} elem={elem}/>
              })}
   </>
    
   
  )
}

export default App