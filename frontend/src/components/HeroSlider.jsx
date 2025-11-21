import React from 'react';
import  imag1 from '../img/hero-carousel-1.jpg';
import  imag2 from '../img/hero-carousel-2.jpg';
import  imag3 from '../img/hero-carousel-3.jpg';
import Slider from 'react-slick';

const HeroSlider = () => {

    const settings = {
        dots: true,
        infinite: true,
        autoplay: true,
        autoplayspeed: 500,
        fade:true,
        arrows: false
    };

    const slidses = [
        {
            image: imag1,
            title: 'Slide 1 Title',
            subtitle: 'Slide 1 Subtitle'   
        },
        {
            image: imag2,
            title: 'Slide 1 Title',
            subtitle: 'Slide 1 Subtitle'   
        },
        {
            image: imag3,
            title: 'Slide 1 Title',
            subtitle: 'Slide 1 Subtitle'   
        },
    ];
    return (
        <div>
            <section className="relative w-full h-[80vh] overflow-hidden">
            <Slider {...settings}>

                {slidses.map((slide, index) => (
                    <div key={index} className="relative w-full h-[80vh]">
                        <img src={slide.image} alt={`Slide ${index + 1}`} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col justify-center items-center text-center text-white px-4">
                            <h2 className="text-4xl text-[#46daea] font-bold mb-4">{slide.title}</h2>
                            <p className="text-lg md:text-2xl">{slide.subtitle}</p>
                            <button className='mt-6 inline-block'>Read more</button>
                        </div>
                    </div>
                ))}


            </Slider>
            </section>
        </div>
    );
}

export default HeroSlider;
