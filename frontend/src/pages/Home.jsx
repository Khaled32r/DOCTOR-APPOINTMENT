import React from 'react';
import HeroSlider from '../components/HeroSlider';
import CallToAction from '../components/CallToAction';
import About from '../components/About';
import Stats from '../components/Stats';
import Depatrment from '../components/depatrment';
import Doctors from '../components/Doctors';
const Home = () => {
    return (
        <div>
            <HeroSlider/>
            <CallToAction/>
            <About/>
            <Stats/>
            <Depatrment/>
            <Doctors/>
        </div>
    );
}

export default Home;
