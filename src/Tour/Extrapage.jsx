import React,{ useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';
import './Tour.css';

const Extrapage = () => {

    useEffect(()=>{
        gsap.registerPlugin(ScrollTrigger);

        gsap.to(".page24 h2",{
            x:-1200,
            // transform: "translateX(-1200px)",
            scrollTrigger:{
                trigger:".page24",
                scroller:"body",
                markers:true,
                start:"top 0%",
                end:"top -100%",
                scrub:3,
                pin:true,
            }
        });
    },[])

    return(
        <div>
            <div className="page24">
                <h2>Experience</h2>
            </div>
        </div>
    )
}

export default Extrapage;