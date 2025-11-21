import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import {toast} from "react-toastify" 

const MyAppointments = () => {

    // const {user}=useContext(AuthContext)

    const [appointments,setAppointments]=useState([])
    const [erro,setError]=useState()

    useEffect(()=>{
        const fetchAppointments=async()=>{
            try {
                const token =localStorage.getItem('token')
                const res=await fetch("http://localhost:8000/appoint/show",{headers:{Authorization:`Bearer ${token}`}})
                const data=await res.json()
                if (!res.ok) {
                    throw new Error(data.message ||"failed to fetch appointments")
                }
                setAppointments(data);

            } catch (error) {
                console.error(error)
                setError(error.message)
            }
    }
    fetchAppointments();
    },[])

    const cancelAppointment=async(id)=>{
        
        try {
            const token=localStorage.getItem('token')
            const res=await fetch(`http://localhost:8000/appoint/remov/${id}`,{
                method:"DELETE",
                headers:{Authorization:`Bearer ${token}`}
            })
            const data=await res.json()
                if (!res.ok) {
                    throw new Error(data.message ||"failed to fetch appointments")
                }
                setAppointments(prevAppointment=>{
                    const updateAppo=prevAppointment.filter((a)=>(a._id !==id))
                    return updateAppo
                })
                toast.success("appointment has deleted")

        } catch (error) {
            console.error(error)
            toast.error(error.message)
        }
    }

    
    return (
        <div className='p-8 bg-gray-100 min-h-screen'>
            <h2 className='text-3xl font-bold text-center mb-8 text-[#008e9b]'>My Appointments</h2>

            {erro && <p className='text-red-500 text-center mb-4'>{erro}</p>}

            <div className='space-y-6 max-2-3xl mx-auto'>
                {appointments?.length===0?(<p className='text-center text-gray-500'>No Appointments</p>) :(
                    appointments?.map((apo)=>(
                        <div key={apo._id} className='flex items-center justify-between bg-white shadow p-4 rounded-lg'>
                            <div className='flex items-center gap-4'>
                                <img className='w-20 h-20 rounded-full object-cover border' src={`http://localhost:8000/uploads/${apo?.doctor?.image}`}/>
                                <div>
                                    <h3 className='text-xl font-semibold'>{apo?.doctor?.name}</h3>
                                    <p className='text-gray-600'>{apo?.reason}</p>
                                    <p>{new Date(apo?.date).toLocaleDateString()}</p>
                                </div>
                            </div>
                            <button className='text-white' onClick={()=>{
                                if(window.confirm("Are you sure you want to cancel this appointment?")){
                                    cancelAppointment(apo?._id)
                                }
                            }}>{"X"}</button>
                        </div>
                    ))

                    )}
            </div>

        </div>
    );
}

export default MyAppointments;
