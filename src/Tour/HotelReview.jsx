import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';

const Review = () => {

    useEffect(()=>{
        gsap.registerPlugin(ScrollTrigger);

        gsap.fromTo(".hotelreview",{
            x:4000,
            opacity:0
        },
        {
            x:0,
            opacity:1,
            duration:2,
            scrollTrigger:{
                trigger:".hotelreview",
                scroller:"body",
                // markers:true,
                start:"top 70%",
                end:"top 40%",
                scrub:4
            }
        })
    },[])

    const [store,setstore] = useState([]);
    const [load,setload] = useState(false);
    const scrollRef  = useRef(null);

    const [like,setlike] = useState(false);

    useEffect(()=>{
        async function Getdata(){
            try {
                setload(true);
                const response = await axios.get('https://userdashboard-b06c3-default-rtdb.firebaseio.com/review.json');
                const all = Object.values(response.data);
                setTimeout(()=>{
                    setload(false);
                    setstore(all);
                },2000)
            } catch (error) {
                setload(false);
                console.log("Error in fetch review",error);
            }
        }
        Getdata();
    },[])

    const changeicon = () => {
        setlike(!like);
    }

    const scrollLeft = () => {
        scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    };

    const scrollRight = () => {
        scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    };

    return(
        <div className="relative hotelreview">
            {/* <h2 className="text-center text-2xl font-semibold my-4">What Our Guests Say</h2> */}
            
            {/* Arrows */}
            <button onClick={scrollLeft} className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white shadow-md px-3 py-2 rounded-full">←</button>
            <button onClick={scrollRight} className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white shadow-md px-3 py-2 rounded-full">→</button>

            {
                load ? (
                    <p className="text-center text-[24px]">Loading Review....</p>
                ) : (
                    <div
                        ref={scrollRef}
                        className="flex overflow-x-auto space-x-4 px-4 py-6 scroll-smooth"
                        style={{ scrollBehavior: 'smooth', scrollbarWidth: 'none' }}
                    >
                        {store.map((val, i) => (
                            <div key={i} className="min-w-[350px] bg-white rounded-lg shadow-md p-4">
                                <div className="flex items-center gap-3">
                                    <img src={val.photo} alt={val.name} className="w-[60px] h-[60px] rounded-full object-cover" />
                                    <h5 className="text-lg font-semibold">{val.name}</h5>
                                </div>
                                <p className="mt-3 text-gray-700 text-[16px]">{val.msg}</p>
                                <div className='flex gap-4'>
                                    <i class={like ? "fa-solid fa-thumbs-up text-green" : "fa-solid fa-thumbs-up"} onClick={changeicon}></i>
                                    <i class={like ? "fa-solid fa-thumbs-down text-red" : "fa-solid fa-thumbs-down"} onClick={changeicon}></i>
                                </div>
                            </div>
                        ))}
                    </div>
                )
            }
        </div>
        // <div className='row'>
        //     {
        //         load ? <p className='text-center text-[35px]'>Loading Review....</p>
        //          :
        //          store.map((val,i)=>{
        //             return <div className='scroll'>
        //                 <div key={i} className='card cardscroll w-[600px]'>
        //                     <div className='card-body'>
        //                         <div className='flex gap-3'>
        //                             <div>
        //                                 <img src={val.photo} className='w-[60px] h-[60px] rounded-full object-cover'/>
        //                             </div>
        //                             <div className='content-center'>
        //                                 <h5>{val.name}</h5>
        //                             </div>
        //                         </div>
        //                         <div className='row mt-3'>
        //                             <div className='col'>
        //                                 <p className='text-[20px]'>{val.msg}</p>
        //                             </div>
        //                         </div>
        //                     </div>    
        //                 </div>
        //             </div>
        //          })
        //     }
        // </div>
    )
}

export default Review;