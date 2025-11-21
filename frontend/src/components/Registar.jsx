import {useContext,useState} from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';


const Registar = () => {

    const {login}=useContext(AuthContext)
    const [form,setForm]=useState({email:'',password:'',name:''})
    const [error,setError]=useState(null)
    const navigator=useNavigate();

    const handleSubmit=async(e)=>{
        e.preventDefault();
        setError(null);
        try {
            const res=await fetch('http://localhost:8000/user/register',{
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
                setError(data.message);
            }
        } catch (error) {
            console.error("Login failed",error);
        }
    }

    return (
        <div className='flex justify-center items-center h-screen bg-[#008e9b5c]'>
            <form className='bg-white p-6 rounded shadow-md w-96 max-w-sm'>
            <h2 className='text-2xl mb-4 text-center font-bold text-[#008e9b]'>Registar</h2>
            {error && <p className='text-red-500 mb-4'>{error}</p>}
            <input
                type='text'
                placeholder='Full Name'
                className='w-full p-2 mb-4 border border-gray-300 rounded'
                value={form.name}
                onChange={(e)=>setForm({...form,name:e.target.value})}
            />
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
            <button onClick={handleSubmit} >Registar</button>
            <Link to="/login" className='text-sm text-blue-500 hover:underline ml-2'>Already have an account? Login</Link>  
            

            
            </form>
        </div>
    );
}

export default Registar;







