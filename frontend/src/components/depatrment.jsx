import React, { useEffect, useState } from 'react';

const Depatrment = () => {

    const [departments, setDepartments] = useState([]);
    const [activeTab, setActiveTab] = useState(null);

    useEffect(() => {
        fetch('http://localhost:8000/dept/all')
            .then(response => response.json())
            .then(data => {
                setDepartments(data);
                if (data.length > 0) {
                    setActiveTab(data[0].id);
                }
            })
            .catch(error => console.error('Error fetching departments:', error));
    }, []);

    return (
        <section className="py-12  max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className='mb-8 text-center'>
                <h2 className='text-3xl font-bold mb-2'>Our Departments</h2>
                <p className='text-gray-600'>Explore the various departments we offer</p>                
            </div>

            <div className="flex flex-col md:flex-row gap-7">
                <ul className="flex md:flex-col space-x-4 md:spaxe-x-0 border-b-0 md:border-r border-gray-300">
                    {departments.map((dep) => (
                        <li key={dep._id}>
                            <button onClick={()=>{setActiveTab(dep._id)}} className={`w-40 block mt-3 mr-4 px-4 py-2 rounded-t md:rounded-tr-none md:rounded-1  ${activeTab===dep._id ? 'bg-[#008e9b] text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
                                {dep?.name}
                            </button>
                        </li>
                    ))
                    }
                </ul>

                <div className='flex-1 bg-[#ffffff5a] p-6 rounded-lg shadow'>
                    {departments?.map((dep) => (
                        dep?._id === activeTab ?(
                            <div key={dep._id} className='flex flex-col md:flex-row items-center gap-6' >
                                <div>
                                    <h3 className='text-[#008e9b]'>{dep.name}</h3>
                                    <p>{dep.description}</p>
                                </div>

                                <div>
                                    {/* image */}
                                </div>
                            </div>
                        ): null
                    )

                    )}
                </div>
            </div>
            
        </section>
    );
}

export default Depatrment;
