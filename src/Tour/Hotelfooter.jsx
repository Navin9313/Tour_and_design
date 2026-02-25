import React,{ useEffect } from 'react';
import logo from './tourlogo-removebg-preview.png';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';

const Footer = () => {

    useEffect(()=>{
        gsap.registerPlugin(ScrollTrigger);

        gsap.fromTo(".footer1",{
            opacity:0,
            x:-1000
        },{
            opacity:1,
            x:0,
            scrollTrigger:{
                trigger:".footer1",
                scroller:"body",
                // markers:true,
                start:"top 40%",
                end:"top 30%",
                scrub:4,
            }
        })
    },[])

    useEffect(()=>{
        gsap.registerPlugin(ScrollTrigger);

        gsap.fromTo(".footer2",{
            opacity:0,
            x:1000
        },{
            opacity:1,
            x:0,
            scrollTrigger:{
                trigger:".footer2",
                scroller:"body",
                start:"top 30%",
                end:"top 10%",
                scrub:4,
            }
        })
    },[])

    return(
        <div className='bg-gradient-to-b from-gray-100 to-gray-300'>
            <div className="row p-4">
                <div className="col-12 col-sm-6 col-md-4 col-lg-3 footer1">
                    <div>
                        <img src={logo} className='w-[400px] h-[400px] flex justify-center'/>
                    </div>
                </div>
                <div className="col-12 col-sm-6 col-md-4 col-lg-3 mt-5 footer1">   
                    <h2 className="">COMPANY</h2>
                    <div className="row">
                        <div className='col mt-4'>
                            <p className='text-[25px]'>About</p>
                            <p className='text-[25px]'>Careers</p>
                            <p className='text-[25px]'>Press</p>
                            <p className='text-[25px]'>Blog</p>
                            <p className='text-[25px]'>Partners</p>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-sm-6 col-md-4 col-lg-3 mt-5 footer2">
                    <h2>SUPPORT</h2>
                    <div className='row'>
                        <div className='col mt-4'>
                            <p className='text-[25px]'>Help Center</p>
                            <p className='text-[25px]'>Safety information</p>
                            <p className='text-[25px]'>Cancellation Option</p>
                            <p className='text-[25px]'>Connect Us</p>
                            <p className='text-[25px]'>Accessibility</p>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-sm-6 col-md-4 col-lg-3 mt-5 footer2">
                    <h2 className=''>STAY UPDATED</h2>
                    <div className='row'>
                        <div className='col mt-4'>
                            <p className='text-[25px]'>Subscribe to our newsletter for travel experiences and specials offers.</p>
                            <div>
                                <input type="text" className='w-[250px] h-[32px] p-2 rounded-lg shadow-lg focus:border-indigo-600 focus:outline-hidden' placeholder='Entre Email here...'/>
                                <button className='w-[60px] h-[32px] bg-indigo-600 text-white rounded-lg shadow-lg outline-offset-2 outline-indigo-700 focus:outline-2'><i class="fa-solid fa-arrow-right"></i></button>
                            </div>
                            <div className='flex justify-center mt-4 space-x-4'>
                                <i class="fa-brands fa-instagram text-[30px] text-pink-500"></i>
                                <i class="fa-brands fa-square-facebook text-[30px] text-blue-800"></i>
                                <i class="fa-brands fa-square-twitter text-[30px] text-blue-500"></i>
                                <i class="fa-brands fa-invision text-[30px] text-blue-700"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer;