import {useContext,useState} from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {


    const {login}=useContext(AuthContext)
    const [form,setForm]=useState({email:'',password:''})
    const [error,setError]=useState(null)
    const navigator=useNavigate();

    const handleSubmit=async(e)=>{
        e.preventDefault();
        setError(null);
        try {
            const res=await fetch('http://localhost:8000/user/login',{
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify(form)
            });
            const data=await res.json();
            if(res.ok){
                login(data.token);
                navigator("/")
                
            }else{
                console.error(data.message);
                setError(data.message)
            }
        } catch (error) {
            console.error("Login failed",error);
        }
    }


    return (
        <div className='flex justify-center items-center h-screen bg-[#008e9b5c]'>
            <form className='bg-white p-6 rounded shadow-md w-96 max-w-sm'>
            <h2 className='text-2xl mb-4 text-center font-bold'>Login</h2>
            {error && <p className='text-red-500 mb-4'>{error}</p>}
            <input
                type='email'
                placeholder='Email'
                className='w-full p-2 mb-4 border border-gray-300 rounded'
                value={form.email}
                onChange={(e)=>setForm({...form,email:e.target.value})}
            />
            <input
                type='password'
                placeholder='Password'
                className='w-full p-2 mb-4 border border-gray-300 rounded'
                value={form.password}
                onChange={(e)=>setForm({...form,password:e.target.value})}
            />
            <button onClick={handleSubmit} >Login</button>
            <br/>
            <Link to="/register" className='text-blue-500 hover:underline'>Don't have an account? Register</Link>
            <br/>
            <Link to="/" className='text-blue-500 hover:underline'>Go to Home</Link>
            
            
            
            </form>
        </div>
    );
}

export default Login;
