import React, { useEffect, useState } from 'react';

const Stats = () => {
    const [doctorCount,setDoctorCount]=useState(0)
    const [departmentCount,setDepartmentCount]=useState(0)

    useEffect(()=>{
        const fetchStats=async()=>{
            try {
                const doctorState=await fetch('http://localhost:8000/doctor/count')
                const departmentState=await fetch('http://localhost:8000/dept/count')

                const doctorData =await doctorState.json()
                const departmentData =await departmentState.json()

                setDoctorCount(doctorData.count || 0)
                setDepartmentCount(departmentData.count || 0)
            } catch (error) {
                console.log(error)
            }
        }
        fetchStats()
    },[])   
    return (
        <section className="py-16 bg-gray-50 ">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1  md:grid-cols-3 gap-8 text-center  ">

                    <div className="bg-[#0097a5] p-6 rounded-lg shadow">
                        <h2 className="text-3xl font-bold text-indigo-600">{doctorCount}</h2>
                        <p className="mt-2 text-gray-600">Doctors</p>
                        <svg className="w-6 h-6 mx-auto text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>    
                    </div>

                    <div className="bg-[#0097a5] p-6 rounded-lg shadow">
                        <h2 className="text-3xl font-bold text-indigo-600">{departmentCount}</h2>
                        <p className="mt-2 text-gray-600">Departments</p>
                        <svg className="w-6 h-6 mx-auto text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>    
                    </div>

                    <div className="bg-[#0097a5] p-6 rounded-lg shadow">
                        <h2 className="text-3xl font-bold text-indigo-600">100+</h2>
                        <p className="mt-2 text-gray-600">Happy Patients</p>
                        <svg className="w-6 h-6 mx-auto text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>    
                    </div>

                </div>   
            </div>
        </section>
    );
}

export default Stats;
