import React from 'react';
import { Link } from 'react-router-dom';
const token = localStorage.getItem('token');
const CallToAction = () => {
    return (
        <section className="bg-[#0097a5] text-white py-12">
            <div className="container mx-auto text-center">
                <h2 className="text-3xl font-bold mb-4">In an emergency? Need help now?</h2>
                <p className="mt-2 mb-2">Our team is available 24/7 to provide urgent care and immediate medical assistance whenever you need it most</p>
                <button className='mt-2'><Link to={`${token?"/add-appointment":"/login"}`}> Make An Appointment</Link></button>
            </div>
        </section>
    );
}

export default CallToAction;
