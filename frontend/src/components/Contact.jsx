import React from 'react';
import { Link } from 'react-router-dom';
const token = localStorage.getItem('token');
const Contact = () => {
    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4">
            <div className="max-w-5xl w-full bg-white/80 backdrop-blur-md rounded-lg shadow-lg overflow-hidden">
                <div className="md:flex">
                    {/* Left: Info panel */}
                    <div className="md:w-1/2 p-8 bg-gradient-to-br from-cyan-100 to-cyan-50">
                        <h2 className="text-3xl font-semibold text-cyan-900 mb-3">Contact Us</h2>
                        <p className="text-cyan-800 mb-6">We welcome your questions and suggestions — fill the form on the right or use the contact details below.</p>

                        <div className="space-y-4">
                            <div className="flex items-start">
                                <div className="p-3 bg-white rounded-full shadow mr-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-9 13V8" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-cyan-900">Email</h4>
                                    <p className="text-sm text-cyan-700">info@example.com</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="p-3 bg-white rounded-full shadow mr-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m0 4v10m6-6h2a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-cyan-900">Phone</h4>
                                    <p className="text-sm text-cyan-700">+966 5X XXX XXXX</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="p-3 bg-white rounded-full shadow mr-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c1.657 0 3-.895 3-2s-1.343-2-3-2-3 .895-3 2 1.343 2 3 2zM6 19v-1a4 4 0 014-4h4a4 4 0 014 4v1" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-cyan-900">Location</h4>
                                    <p className="text-sm text-cyan-700">Riyadh, Saudi Arabia</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6">
                        
                            <button><Link className="px-6 py-3 rounded-md font-bold" to={`${token?"/add-appointment":"/login"}`}>Book Appointment</Link></button>
                        </div>
                    </div>

                    {/* Right: Static form (non-functional) */}
                    <div className="md:w-1/2 p-8">
                        <h3 className="text-xl font-semibold text-cyan-900 mb-4">Send a Message</h3>
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" placeholder="Full name" className="w-full border border-cyan-200 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-300" />
                                <input type="email" placeholder="Email address" className="w-full border border-cyan-200 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-300" />
                            </div>


                            <input type="text" placeholder="Phone number" className="w-full border border-cyan-200 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-300" />

                            <input type="text" placeholder="Subject" className="w-full border border-cyan-200 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-300" />

                            <textarea placeholder="Message" rows={5} className="w-full border border-cyan-200 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-300" />

                                        <div className="flex gap-3">
                                            <button type="button" className="px-6 py-3 rounded-md font-bold">Send</button>
                                            <button type="button" className="px-6 py-3 rounded-md bg-transparent border border-cyan-200">Clear</button>
                                        </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
