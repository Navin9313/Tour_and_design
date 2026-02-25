import axios from 'axios';
import React, { useEffect, useState,useRef } from 'react';
import { gsap } from 'gsap';
import Draggable from 'react-draggable';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const AllHotelList = () => {

    useEffect(()=>{
        gsap.registerPlugin(ScrollTrigger);

        gsap.fromTo(".sp",{
            x:1000,
            opacity:0
        },
        {
            x:0,
            opacity:1,
            duration:4,
            // ease: "back.out(1.7)",
            scrollTrigger:{
                trigger:".sp",
                scroller:"body",
                start:"top 70%",
                end:"top 40%",
                scrub:5
            }
        });
    },[])

    const nodeRef = useRef(null);
    const [hotelstore,sethotelstore] = useState([]);
    const [show,setshow] = useState(false);

    useEffect(()=>{
        async function fetchdata(){
            const res = await axios.get('https://userdashboard-b06c3-default-rtdb.firebaseio.com/Hotel.json');
            const all = Object.values(res.data);

            sethotelstore(all);
        }
        fetchdata();

    },[]);

    const visible = show ? hotelstore : hotelstore.slice(0,3);

    return(
        <div>
             
                <div  className='row sp px-4'>
                {  
                    visible.map((val,i)=>{
                        return  <Draggable nodeRef={nodeRef}>
                                <div ref={nodeRef} className='col-sm-6 col-md-6 col-lg-4 col-xl-4 flex justify-center'>
                                    <div className='card hotelcard mt-3 shadow-xl rounded-xl h-[250px] w-[380px] md:h-[300px] w-[380px] lg:h-[250px] lg:w-[370px] xl:h-[250px] xl:w-[410px]'>
                                        <img src={val.img} alt={val.name} className='md:h-[210px] w-[380px] lg:h-[250px] lg:w-[370px] xl:h-[250px] xl:w-[410px]' />
                                        <div className='card-body'>
                                            <p><strong>Hotel Name : </strong>{val.name}</p>
                                            <div className='flex justify-between'>
                                                <p><strong>Price : </strong>{val.price} / per Day</p>
                                                <button className='w-[100px] h-[35px] bg-white border-3 rounded-lg hover:text-white hover:text-red-900 font-semibold'>Book Now</button>
                                            </div>
                                        </div>
                                    </div> 
                                </div>
                                </Draggable>
                    })
                }
                </div>
                <div className='row '>
                    <div className='col flex justify-center mt-3'>
                        <button className='w-[150px] h-[50px] rounded-full bg-white text-black shadow-xl' onClick={()=>setshow(!show)}>
                            { show ? "view less" : "view more" }
                        </button>
                    </div>
                </div>
            
        </div >
    )
}

export default AllHotelList;