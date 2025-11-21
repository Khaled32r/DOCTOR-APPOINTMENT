import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./components/Login";
import Registar from "./components/Registar";
import AddDoctor from "./components/Add-Doctor"
import AddDepartment from "./components/Add-Department"
import AddAppointment from "./pages/AddAppointment";
import Contact from "./components/Contact";
import Services from "./components/Services";
import AllDoctors from "./pages/AllDoctors";
import DoctorDetails from "./pages/DoctorDetails";
import MyAppointments from "./pages/myAppointments";

import {ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css"

function App() {

	return (
		<>
			<Navbar/>

			<Routes>
				<Route index path="/" element={<Home/>}/>
				<Route path="/login" element={<Login/>}/> 
				<Route path="/register" element={<Registar/>}/>
				<Route path="/add-appointment" element={<AddAppointment/>}/>
				<Route path="/Add-Doctor" element={<AddDoctor/>}/>
				<Route path="/Add-Department" element={<AddDepartment/>}/>
				<Route path="/contact" element={<Contact/>}/>
				<Route path="/services" element={<Services/>}/>
				<Route path="/allDoctors" element={<AllDoctors/>}/>
				<Route path="/doctor/:id" element={<DoctorDetails/>}/>
				<Route path="/my-appointments" element={<MyAppointments/>}/>
			</Routes>
			<ToastContainer position="top-right" autoClose={300}/>
		</>
	);
}

export default App;