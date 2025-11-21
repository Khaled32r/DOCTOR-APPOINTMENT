import React from 'react';
import { Link } from 'react-router-dom';


const services = [
    {
        title: 'General Consultation',
        desc: 'Professional general practitioners for routine check-ups and health advice.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422A12.083 12.083 0 0112 21.5 12.083 12.083 0 015.84 10.578L12 14z" />
            </svg>
        ),
    },
    {
        title: 'Pediatrics',
        desc: 'Child health services with a focus on preventive care and vaccinations.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.866-3.582 7-8 7h16c-4.418 0-8-3.134-8-7z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11V7m0 0L9 9m3-2l3 2" />
            </svg>
        ),
    },
    {
        title: 'Dental Care',
        desc: 'Comprehensive dental exams, cleaning and emergency dental procedures.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2c1.38 0 2.5 1.12 2.5 2.5S13.38 7 12 7 9.5 5.88 9.5 4.5 10.62 2 12 2z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 14c0-3 3-5 6-5s6 2 6 5v4H6v-4z" />
            </svg>
        ),
    },
    {
        title: 'Radiology',
        desc: 'X-ray and imaging services using modern equipment and fast reporting.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7h18M3 12h18M3 17h18" />
            </svg>
        ),
    },
];

const Services = () => {
    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4">
            <div className="w-full max-w-6xl">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-cyan-900">Our Services</h1>
                    <p className="mt-3 text-cyan-800">High-quality medical care across multiple specialties. Browse our main services below.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((s) => (
                        <div key={s.title} className="bg-white/90 rounded-lg p-6 shadow hover:shadow-lg transition">
                            <div className="flex items-center justify-center h-16 w-16 rounded-md bg-cyan-50 mb-4">
                                {s.icon}
                            </div>
                            <h3 className="text-lg font-semibold text-cyan-900 mb-2">{s.title}</h3>
                            <p className="text-sm text-cyan-700 mb-4">{s.desc}</p>
                            <button type="button" className="px-4 py-2 rounded-md font-bold">Learn more</button>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-cyan-800 mb-4">Need help choosing a service? Our team is here to assist you.</p>
                    <button type="button" className="px-8 py-3 rounded-md font-bold"><Link to="/contact">Contact Support</Link></button>
                </div>
            </div>
        </div>
    );
};

export default Services;
