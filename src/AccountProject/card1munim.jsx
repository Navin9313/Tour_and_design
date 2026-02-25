import React, { useEffect,useRef } from "react";
import { gsap } from "gsap";
import Draggable from "react-draggable";

const Cardmunim1 = ({icon,value,title,color}) => {

    // const timeline = gsap.timeline();
    const nodeRef = useRef(null);

    useEffect(()=>{
        gsap.fromTo(".cardinner",{
            x: 250,        // start 250px left
            opacity: 0,     // start invisible
            ease: 'back.in',
        },{
            // x:250,
            // opacity:1,
            // duration:1,
            // ease:'power2.out',
            x: 0,           // animate to natural position
            opacity: 1,     // fade in
            duration: 2,
           
            ease: 'power2.out',
            stagger: 0.2,   
        })
    },[])

    return(
        <Draggable nodeRef={nodeRef}>
            <div ref={nodeRef} className={`card mt-3 ${color} cardinner`}>
                <div className="card-body">
                    <div className="flex gap-3">
                    <div className={`mt-2 flex justify-center item-center p-2 w-12 h-12 ${color ? "bg-white" : "bg-blue-500"} rounded-lg`}>
                            <i class={`${icon}` }></i>
                    </div>
                    <div className="item-center">
                            <h3>$ {value}</h3>
                            <p>{title}</p>
                    </div>
                    </div>
                </div>
            </div>
        </Draggable>
    )
}

export default Cardmunim1;