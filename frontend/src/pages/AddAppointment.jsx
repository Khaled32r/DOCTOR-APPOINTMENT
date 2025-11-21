import {useState,useEffect} from 'react';

const AddAppointment = () => {

    const [doctors, setDoctors] = useState([]);

    const [form,setForm]=useState({
        doctor:'',
        date:'',
        reason:''
    })

    useEffect(() => {
        const fetchDoctors = async () => {
            const res=await fetch('http://localhost:8000/doctor/all');
            const data=await res.json();
            setDoctors(data);
        }
        fetchDoctors();
    }, []);

    async function  handleSubmit(e){
        
        e.preventDefault();

        const res=await fetch('http://localhost:8000/appoint/Add',{
            method:'POST',
            headers:{
                'Content-Type':'application/json',
                Authorization:`Bearer ${localStorage.getItem('token')}`
            },
            body:JSON.stringify(form)})
            
        const data=await res.json();    
        if(res.ok){
            alert('Appointment added successfully');
            setForm({
                doctor:'',
                date:'',
                reason:''
            })
        }else{
            alert(data.message);
        }

        
    }

    function handleChange(e){
        setForm({...form,[e.target.name]:e.target.value})
    }

    return (
        <div className='flex justify-center items-center h-screen '>
            <form onSubmit={handleSubmit} className='bg-white p-6 rounded shadow-md w-full max-w-md'>
                <h2 className='text-2xl font-bold md-6 text-center'>Add Appointment</h2>
                <label className='block mb-2 text-sm font-semibold'>Doctor</label>

                <select name='doctor' value={form.doctor} onChange={handleChange} required className='w-full p-2 border  rounded mb-4'>
                    <option value=''>Select a doctor</option>
                    {doctors.map((doc) => (
                        <option key={doc._id} value={doc._id}>{doc.name} - {doc.specialty}</option>
                    ))}
                </select>
                <label className='block mb-2 text-sm font-semibold'>Date</label>
                <input type='date' name='date' value={form.date} onChange={handleChange} required className='w-full p-2 border  rounded mb-4'/>
                <label className='block mb-2 text-sm font-semibold'>Reason</label>
                <textarea name='reason' value={form.reason} onChange={handleChange} required className='w-full p-2 border  rounded mb-4'/>

                <button type='submit' className='w-full bg-[#008e9b] text-white p-2 rounded hover:bg-[#007a86] transition duration-300'>Submit</button>

            </form>
        </div>
    );
}

export default AddAppointment;
