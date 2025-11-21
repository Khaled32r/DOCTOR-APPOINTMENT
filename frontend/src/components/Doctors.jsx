import React, { useEffect, useState } from 'react';
import {Link} from "react-router-dom"
const Doctors = () => {
    
    const [doctors,setDoctor]=useState([])

    useEffect(()=>{
        const feachedDoctors=async()=>{
            try {
                const res= await fetch("http://localhost:8000/doctor/all")
                const data=await res.json()
                if(!res.ok){
                    throw new Error(data.message ||"failed to feact doctors")
                }
                setDoctor(data.slice(0,3))
            } catch (error) {
                console.error(error)
            }
        }
        feachedDoctors();
    },[])


    return (
        <div className='p-8  min-h-screen'>
            <h2 className='text-3xl font-bold text-center mb-8 text-[#008e9b]'>Our Doctors</h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 max-2-6xl mx-auto'>
                {doctors?.map((doc) => (
                    <div className='bg-white rounded-lg shadowv p-4 text-center' key={doc._id}>
                        <Link to={`/doctor/${doc._id}`}>
                            <img className='w-32 h-32 mx-auto rounded-full object-cover border mb-4' alt='doctor' src={`http://localhost:8000/uploads/${doc.image}`}/>

                            <h3 className='text-xl font-semibold'>{doc.name}</h3>
                            <p className='text-gray-600'>{doc.specialty}</p>
                            <p className='text-sm'>{doc?.experienceyears} Years OF Experience</p>
                        </Link>
                    </div>
                ))}
                <div className='flex justify-center mt-8'>
                    <Link className='bg-[#008e9b] text-white p-6 rounded hover:bg-[#007885] transition' to="/allDoctors">
                        see all doctors ➜
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Doctors;
