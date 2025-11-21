import React from 'react';
import AboutUS from '../img/about.jpg'
const About = () => {
    return (
        <section className='py-16 bg-gray-50'>
            <div className='text-center mb-12'>
                <h2 className='text-3xl font-bold mb-3 text-[#008e9b]'>About Us</h2>
                <p className='text-gray-600 max-w-2xl mx-auto'>
                    We are dedicated to providing the best healthcare
                    services with a focus on patient care and satisfaction.
                    Our mission is to make healthcare accessible and efficient
                    for everyone.
                </p>
                <div className='max-w-6xl mx-auto mt-8 px-4 grid grid-cols-1 md:grid-cols-2 gap-8'>
                    <div className='relative'>
                        <img src={AboutUS} className='rounded-lg shadow-md' alt='About Us' />
                        <a href='https://www.youtube.com/watch?v=Y7f98aduVJ8' className='absolute inset-0 flex items-center justify-center'>
                            <div className='bg-white p-4 rounded-full shadow-lg hover:shadow-xl transition'>
                                <svg className='w-8 h-8 text-red-600' fill='currentColor' viewBox='0 0 24 24'>
                                    <path d='M8 5v14l11-7z' />
                                </svg>
                            </div>
                        </a>
                    </div>
                    <div>
                        <h3 className='text-2xl font-semibold mb-4'>We are committed 
                            to providing trusted healthcare services with a patient-centric approach,
                            advanced technology, and a compassionate team.your well-being is our priority.
                        </h3>
                        <p className='text-[#008e9b]'>
                            "we steive to deliver exceptional healthcare services with a patient-centric approach,
                            advanced technology, and a compassionate team. Your well-being is our priority."
                        </p>

                        <ul className='list-disc list-inside mt-4 space-y-2 text-gray-700'>
                            <li>Experienced and compassionate medical professionals.</li>
                            <li>State-of-the-art facilities and advanced technology.</li>
                            <li>Comprehensive range of healthcare services.</li>
                            <li>Patient-centric approach to care and treatment.</li>
                            <li>Commitment to quality and safety standards.</li>
                        </ul>
                        <button className='mt-6 px-6 py-3 bg-[#008e9b] text-white rounded-lg shadow hover:bg-[#007a87] transition'>
                            Learn More
                        </button>   
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
