import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import logo from '../img/logo.png';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const {user,logout}=useContext(AuthContext)

    return (
        <nav className='bg-white shadow-md text-[#008e9b] flex justify-between'>
            <div>
                <img src={logo} alt='Logo' className='h-12 m-2' />
            </div>

            <ul className='flex space-x-4 items-center mr-4'>
                <li><Link to='/'>Home</Link></li>
                <li><Link to='/services'>Services</Link></li>
                <li><Link to='/contact'>Contact</Link></li>

                {user?.role === 'admin'&&(
                    <>
                        <li><Link to='/Add-Doctor'>Add Doctor</Link></li>
                        <li><Link to='/Add-Department'>Add Department</Link></li>
                    </>
                )}

                {user?.role === 'user'&&(
                    <>
                        <li><Link to='/add-appointment'>Add Appointment</Link></li>
                        <li><Link to='/my-appointments'>My Appointment</Link></li>
                    </>
                    
                )}

                {!user && (
                    <>
                        <li><Link to='/login'>Login</Link></li>
                        <li><Link to='/register'>Register</Link></li>
                    </>
                )}
                {user && (
                    <li><button onClick={logout}>Logout</button></li>
                )}
            </ul>
        </nav>
    );
}

export default Navbar;
