import React, { useContext, useState } from 'react';
import {AuthContext} from "../contexts/AuthContext"
import avatar from "../img/image-1754229188772-728062718.png"

const AddDoctor = () => {
    const {user}= useContext(AuthContext)
    const [preview,setPreview]=useState(null)
    const [error,setError]=useState(null)
    const [form,setForm]=useState({
        name:"",
        specialty:"",
        experienceYears:"",
        description:"",
        image:null,
    })

    function handleChange(e){
        const {name,value,files}=e.target
        if (files) {
            const file =files[0]
            setForm({...form,image:file})
            setPreview(URL.createObjectURL(file));
        }else{
            setForm({...form,[name]:value})
        }
    }

    async function handleSubmit(e){

        e.preventDefault()
        setError(null);
        try {
        const token=localStorage.getItem("token")
        const formData=new FormData()

        formData.append("name",form.name)
        formData.append("specialty",form.specialty)
        formData.append("experienceYears",form.experienceYears)
        formData.append("description",form.description)

        if(form.image) {formData.append("image",form.image)}

        const res=await fetch("http://localhost:8000/doctor/addDoctor",{
            method:'POST',
            headers:{Authorization:`Bearer ${token}`},
            body:formData,
        })

        const data =await res.json();

        if(!res.ok){throw new Error(data.message || "failed to add doctor")}

        alert("doctor added succegully")
        setForm({name:"",specialty:"",experienceYears:"",description:"", image:null})

        } catch (error) {
            console.error(error.message)
        }
    }

    if (user?.role !=="admin") {
        return <div className='flex items-center h-screen'>
            Only admin can add doctors
        </div>
    }

    
    return (
        <div className='flex justify-center items-center h-screen bg-gray-100'>
            <form onSubmit={handleSubmit} className='bg-white shadow-lg rounded-lg p-8 w-full max-w-3xl flex gap-8' encType='multipart/form-data'>

                <div className=' flex flex-col items-center w-1/3'>
                    <div className='w-32 h-32 rounded-full overflow-hidden border-2 border-gray-300'>
                        {preview?
                            (<img alt='doctor'src={preview} className='object-cover w-full h-full'/>
                                ):<img alt='doctor'src={avatar}/>
                        }
                    </div>

                    <button type='button' onClick={()=>{document.getElementById("fileInput").click()}} className='mt-4'>Choose Image</button>
                    <input id='fileInput' onChange={handleChange} type='file' accept='image/*' className='hidden'/>
                </div>

                <div className='w-2/3'>

                    <h2 className='text-2xl font-bold mb-6 text-[#008e9b] text-center'>Add new Doctor</h2>
                    
                    {error && <p className='text-red-500'>{error}</p>}

                    <label className='block mb-2 font-semibold'>Name</label>
                    <input value={form.name} onChange={handleChange} type='text' name='name' required className='w-full mb-4 p-2 border rounded'/>

                    <label className='block mb-2 font-semibold'>Specialty</label>
                    <input value={form.specialty} onChange={handleChange} type='text' name='specialty' required className='w-full mb-4 p-2 border rounded'/>

                    <label className='block mb-2 font-semibold'>Experience Years</label>
                    <input value={form.experienceYears} onChange={handleChange} type='number' name='experienceYears' required className='w-full mb-4 p-2 border rounded'/>

                    <label className='block mb-2 font-semibold'>Description</label>
                    <input value={form.description} onChange={handleChange} type='text' name='description' required className='w-full mb-4 p-2 border rounded'/>
                    
                    <button type='submit'>Add Doctor</button>
                </div>

            </form>
        </div>
    );
}

export default AddDoctor;
