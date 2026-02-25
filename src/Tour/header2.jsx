import React, { useEffect, useState } from 'react';
import Tourlogo from './tourlogo-removebg-preview.png';
import { NavLink } from 'react-router-dom';
import { getAuth,onAuthStateChanged } from 'firebase/auth';
import { app } from './firebase';

const auth = getAuth(app);

const Head = () => {

    const [user,setuser] = useState(null);

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth,(currentuser)=>{
            setuser(currentuser);
        })
        return () => unsubscribe();
    },[])

    return(
        <div>
            <div className='grid grid-cols-[50%_auto] lg:grid-cols-[15%_65%_auto] header1'>
                <div className='flex lg:justify-center'>
                    <img src={Tourlogo} className='w-[120px] h-[120px] rounded-lg'></img>
                </div>
                <div className='p-4 hidden lg:block'>
                    <ul className='flex justify-center gap-8 text-white text-[22px] font-semibold header2'>
                        <NavLink to="/">
                            <li>Home</li>
                        </NavLink>
                        <li>Hotels</li>
                        <li>Experience</li>
                        <li>About Us</li>
                        <li>Contact Us</li>
                    </ul>
                </div>
                <div className='flex justify-center p-4 hidden lg:block btnn'>
                    {/* <button className='w-[180px] h-[35px] border-1 rounded-lg  font-semibold bt'>Log In</button> */}
                    <img src={user?.photoURL} className='w-[60px] h-[60px] rounded-full ' />
                </div>
                <div className='block lg:hidden flex justify-end p-[30px] align-item-center'>
                    <i class="fa-solid fa-bars text-[35px]"></i>
                </div>
            </div>
        </div>
    )
}

export default Head;