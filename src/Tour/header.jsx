import React, { useEffect, useState } from 'react';
import Tourlogo from './tourlogo-removebg-preview.png';
import Tourvideo from './videoplayback.mp4';
import sea from './sea.mp4';
import './Tour.css';
import axios from 'axios';
import { gsap } from 'gsap';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import AllHotelList from './Allhotellist';
import { getAuth,onAuthStateChanged, signOut, updateEmail } from 'firebase/auth';
import { app } from './firebase';
import Footer from './Hotelfooter';
import Review from './HotelReview';
import { useParams } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Extrapage from './Extrapage';


const auth = getAuth(app);

const Tourheader = () => {

    const location = useLocation();

    useEffect(()=>{
        gsap.fromTo(".head",{
            x:2000,
            opacity:0
        },{
            x:0,
            opacity:1,
            duration:3,
            ease:'back.out'
        })
    },[])

    useEffect(()=>{
        gsap.fromTo(".text",{
            opacity:0
        },{
            opacity:1,
            duration:5
        })
    },[])


    useEffect(()=>{
        gsap.registerPlugin(ScrollTrigger);

        gsap.fromTo(
            ".hotelcard1", 
            {
                opacity: 0,
                x: 200,
                scale: 0.9
            }, 
            {
                opacity: 1,
                x: 0,
                scale: 1,
                duration: 3,
                ease: "back.out(1.7)",
                scrollTrigger: {
                    trigger: ".hotelcard1",
                    scroller: "body",  
                    // markers: true,
                    start: "top 70%",
                    end: "top 40%",
                    scrub:3,
                }
            }
        );
    },[])

    useEffect(()=>{
        gsap.registerPlugin(ScrollTrigger);

        gsap.fromTo(".reviews",{
            opacity:0,
            y:300
        },{
            opacity:1,
            y:0,
            scrollTrigger:{
                trigger:".reviews",
                scroller:"body",
                start:"top 70%",
                end:"top 10%",
                scrub:4,
            }
        })
    },[])

    const [checkin,setcheckin] = useState('');
    const [checkout,setcheckout] = useState('');
    const [member,setmember] = useState('');
    const [hotellist,sethotellist] = useState([]);
    const [error,seterror] = useState(false);
    const [loading,setloading] = useState(false);
    const [view,setview] = useState([]);
    const navigate = useNavigate();

    const [user,setuser] = useState(null);
    const [btn,setbtn] = useState(false);
    const [country,setcountry] = useState('India');
    const [state,setstate] = useState('Gujarat');
    const [city,setcity] = useState('Surat');
    const [address,setaddress] = useState('304,Ambey Valley,Opt Santosa Heights,Vip Circle,Utran');
    const [bio,setbio] = useState('Hyy i am Navin Patel From Banaskantha BCA Student Full-Stack Developer.');
    const [useremail,setemail] = useState();
    const [username,setusername] = useState();

    console.log("User Email",useremail);

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth,(currentuser)=>{
            if(currentuser){
                setuser(currentuser);
                setemail(currentuser.email)
                setusername(currentuser.displayName)
                setbtn(true)
            }else{
                setuser(null);
            }
        });
        return () =>unsubscribe();
    },[]);

    console.log(user?.email);
    const Signout = () => {
        signOut(auth).then((value)=>console.log("user Logg-out",value))
        navigate('/login');
    }

    async function CheckHotel(){

        try {
            setloading(true);
            seterror(false);

            const Findhotel = await axios.get(`https://userdashboard-b06c3-default-rtdb.firebaseio.com/Hotel.json`);
            console.log(Findhotel.data);
            const allhotel = Findhotel.data;

            const hotelarray = Object.values(allhotel);
            console.log(hotelarray);
            const filterhotel = hotelarray.filter((hotel)=>{
               return hotel.member == member
            })
            console.log(filterhotel);

            setTimeout(()=>{
                setloading(false);
                sethotellist(filterhotel);
                navigate(`/filter`,{state : {hotellist:filterhotel}});
            },3000)

        } catch (error) {
            seterror(true);
            setloading(false);
            console.log("Error in fetching hotel list");
        }
    }
    
    function inn() {
        const today = new Date();
        const date = String(today.getDate()).padStart(2, '0');
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const year = today.getFullYear();
        return `${year}-${month}-${date}`; 
    }

    function Updateemail(){
        if(btn){
            setemail(useremail);
            setusername(username);
        }
    }
    console.log("update email",useremail);

    if(error){
        return <h2>Something want wrong</h2>
    }
    if(loading){
        return <div style={{display:"flex",justifyContent:"center",alignItems:"center",height:"80vh"}}>
            <div className="spinner-border" style={{padding:"70px"}}></div>
        </div>
    }
   
    return(
        <>
        <div className="bg-[url('https://s7ap1.scene7.com/is/image/incredibleindia/dal-lake-srinagar-jammu-&-kashmir-2-attr-hero?qlt=82&ts=1726816668703')] lg:bg-[url('https://images.pexels.com/photos/1266831/pexels-photo-1266831.jpeg?cs=srgb&dl=pexels-asadphoto-1266831.jpg&fm=jpg')] w-full h-[780px] bg-cover">
            <div className='grid grid-cols-[50%_auto] lg:grid-cols-[15%_65%_auto] head'>
                <div className='flex lg:justify-center'>
                    <img src={Tourlogo} className='w-[120px] h-[120px] rounded-lg'></img>
                </div>
                <div className='p-4 hidden lg:block'>
                    <ul className='flex justify-center gap-8 text-white text-[22px] font-semibold'>
                        <li>Home</li>
                        <NavLink to="/insert" className='nav-link'>
                            <li>Hotels</li>
                        </NavLink>
                        <li>Experience</li>
                        <li>About Us</li>
                        <li>Contact Us</li>
                        <NavLink to="/review" className="nav-link">
                            <li>Review</li>
                        </NavLink>
                    </ul>
                </div>
                <div className='flex justify-center p-4 hidden lg:block'>
                    {/* <button className='w-[180px] h-[35px] bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:bg-gradient-to-r from-blue-700 to red-500 text-white font-semibold'>Log In</button> */}

                    <div className="dropdown">
                        <img src={user?.photoURL} alt="User Profile" className="w-[50px] h-[50px] rounded-full shadow-xl dropdown-toggle" data-bs-toggle="dropdown"/>
                        <ul className="dropdown-menu w-64 p-2 shadow-lg border rounded-xl">
                            <li className='dropdown-header p-2'>
                                <div className='flex space-x-3'>
                                    <div>
                                        <img src={user?.photoURL} className='w-[50px] h-[50px] rounded-full' />
                                    </div>
                                    <div>
                                        {/* <h4 className='mt-2'>{user?.displayName}</h4> */}
                                        <h4 className='content-center'>{username}</h4>
                                    </div>
                                </div>
                            </li>
                            <li><span className="dropdown-item-text p-2">{useremail}</span></li>
                            <li><hr className="dropdown-divider"></hr></li>
                            <li><a className="dropdown-item p-2" href="#" data-bs-toggle="modal" data-bs-target="#exampleModal">Manage account</a></li>
                            <li><a className="dropdown-item p-2" href="#">My Bookings</a></li>
                            <li><a className="dropdown-item text-danger p-2" href="#" onClick={Signout}>Sign out</a></li>
                        </ul>
                    </div>
                </div>
                <div className='block lg:hidden flex justify-end p-[30px] align-item-center'>
                    <i class="fa-solid fa-bars text-[35px]"></i>
                </div>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-[70%_auto]'>
                <div className='p-4'>
                    <p className='text-[45px] text-white font-semibold' id="line1">Discover your journey.<p>Embrace the adventure waiting just beyond the horizon.</p></p>
                    <p className='text-white text-[30px] font-semibold' id="line2">Where will the road take you next? Find your path with us.</p>
                </div>
                <div>

                </div>
            </div>

            <div className='grid grid-cols-1 p-4 text'>
                <div className='card rounded-lg md:w-[740px] lg:w-[800px] !hidden md:!block'>
                    <div className='card-body'>
                        <div className='row'>
                            <div className='col-md-3 col-lg-3'>
                                <label htmlFor="">Check In :</label>
                                <input type="date" min={inn()} value={checkin} onChange={(e)=>setcheckin(e.target.value)} className='form-control'/>
                            </div>
                            <div className='col-md-3 col-lg-3'>
                                <label htmlFor="">Check Out :</label>
                                <input type="date" min={checkin ? checkin : inn()} value={checkout} onChange={(e)=>setcheckout(e.target.value)} className='form-control'/>
                            </div>
                            <div className='col-md-3 col-lg-3'>
                                <label htmlFor="">Member : </label>
                                <input type="number" value={member} onChange={(e)=>setmember(e.target.value)} className='form-control' placeholder='Enter Member..'/>
                            </div>
                            <div className='col-md-3 col-lg-3 p-3'>
                                <button className='btn btn-primary w-full' onClick={CheckHotel}>Check Availability</button>
                            </div>  
                        </div>
                    </div>
                </div>

                <div className='block md:hidden'>
                    <button className='bg-blue-800 text-white font-semibold px-4 py-2 rounded-lg hover:bg-white hover:text-blue-700 transition-colors duration-300 ease-in-out'>Check Availability</button>
                </div>
            </div>
        </div>

        <div className='bg-[#f0f8ff] py-10 '>
            <div className='row mt-5 text-center hotelcard1'>
                <div className='col'>
                    <h2 className='font-semibold text-[50px]'>Featured Destination</h2>
                    <p className='font-semibold text-gray-600 max-w-xl mx-auto'>Discover our handpicked selection of exceptional properties around the world,
                    offering unparalleled luxury and unforgettable experiences.</p>
                </div>
            </div>
        
            <div className='mt-3 '>
                <AllHotelList />
            </div>
        </div>

        {/* <Extrapage /> */}

        
        <div className='bg-[#f7f9fb]'>
            <div className='text-center p-4 mb-3 reviews'>
                <h4 className='text-[50px] font-semibold mt-5'>Customer's Review</h4>
                <p className='text-[17px] font-semibold text-gray-600 max-w-[700px] mx-auto'>Discover why discerning travelers consistently choose Travel for their exclusive and luxurious accommodations around the world.</p>
            </div>
            
            <div className='mb-4'>
                <Review />
            </div>
        </div>
        

        <div className='text-center'>
            <Footer />
        </div>


        {/* Extra features */}

        <div className="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                <div className="modal-content">
                    <div className="modal-header">
                            <h5 className="modal-title" id="exampleModalLabel">Manage Account</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div className='flex gap-4'>
                            <div>
                                <img src={user?.photoURL} className='w-[120px] h-[120px] rounded-full'/>
                            </div>
                            <div className='content-center'>
                                {/* <h4 className='text-[30px]'>{user?.displayName}</h4> */}
                                <h4 className='text-[30px]'>{username}</h4>
                                <h6 className='text-gray-700'>Supports PNGs, JPEGs and GIFs under 3MB</h6>
                            </div>
                        </div>  
                                
                        <div className='mt-4 mb-4'>
                            <div className='border-2 text-black-800'></div>
                        </div>

                        <div className='mt-2'>
                            <h2>Basic details</h2>
                            <div>
                                <div className='row'>
                                    <div className='col-12'>
                                        <label htmlFor="" className='text-[20px] text-black-800'>First Name</label><br></br>
                                        <input type="text" value={username} onChange={(e)=>setusername(e.target.value)} className='w-[350px] h-[32px] border-3 mt-1 p-2 rounded-lg outline-offset-2 outline-indigo-600 focus:outline-2'/>
                                    </div>
                                    {/* <div className='col-6'>
                                        <label htmlFor="" className='text-[20px] text-black-800'>Last Name</label><br></br>
                                        <input type="text" className='w-[350px] h-[32px] border-3 mt-1 p-2 rounded-lg outline-offset-2 outline-indigo-600 focus:outline-2'/>
                                    </div> */}
                                    <div className='col-6 mt-2'>
                                        <label htmlFor="" className='text-[20px] text-black-800'>Email Address</label><br></br>
                                        <input type="text" value={useremail} onChange={(e)=>setemail(e.target.value)} className='w-[350px] h-[32px] border-3 mt-1 p-2 rounded-lg outline-offset-2 outline-indigo-600 focus:outline-2'/>
                                    </div>
                                </div>

                                <div className='row mt-2'>
                                    <div className='col-8'>
                                        <label htmlFor="" className='text-[20px]'>Bio</label><br />
                                        <textarea value={bio} onChange={(e)=>setbio(e.target.value)} className='w-[450px] h-[82px] border-3 mt-1 p-2 rounded-lg outline-offset-2 outline-indigo-600 focus:outline-2'></textarea>
                                    </div>
                                </div>

                                <div className='row'>
                                    <div className='col-12 mt-4 mb-4'>
                                        <div className='border-2 text-black-800'></div>
                                    </div>
                                </div>

                                <div className='row'>
                                    <div className='col-6'>
                                        <label htmlFor="" className='text-[20px]'>Country</label>
                                        <input type="text" value={country} onChange={(e)=>setcountry(e.target.value)} className='w-[350px] h-[32px] border-3 rounded-lg p-2 mt-1 outline-offset-2 outline-indigo-600 focus:outline-2' />
                                    </div>
                                    <div className='col-6'>
                                        <label htmlFor="" className='text-[20px]'>State</label><br />
                                        <input type="text" value={state} onChange={(e)=>setstate(e.target.value)} className='w-[350px] h-[32px] border-3 rounded-lg p-2 mt-1 outline-offset-2 outline-indigo-600 focus:outline-2' />
                                    </div>
                                    <div className='col-12 mt-2'>
                                        <label htmlFor="" className='text-[20px]'>city</label><br />
                                        <input type="text" value={city} onChange={(e)=>setcity(e.target.value)} className='w-[350px] h-[32px] border-3 rounded-lg p-2 mt-1 outline-offset-2 outline-indigo-600 focus:outline-2' />
                                    </div>
                                    <div className='col-12 mt-2'>
                                        <label htmlFor="" className='text-[20px]'>Address</label><br />
                                        <input type="text" value={address} onChange={(e)=>setaddress(e.target.value)} className='w-[450px] h-[32px] border-3 rounded-lg p-2 mt-1 outline-offset-2 outline-indigo-600 focus:outline-2' />
                                    </div>
                                </div>

                                <div className='row mt-5'>
                                    <div className='col'>
                                        <h2 className='text-[30px]'>Login History</h2>
                                        <p className='text-gray-800'>Your recent login activity</p>
                                        <h5><div className='text-gray-900 mb-1'>CreateAccount Date : </div>{user?.metadata.creationTime}</h5>
                                        <h5><div className='text-gray-900 mb-1'>LastLogin Date : </div>{user?.metadata.lastSignInTime}</h5>
                                    </div>
                                </div>

                                <div className='row'>
                                    <div className='col flex justify-end'>
                                        {
                                            btn ? <button onClick={Updateemail} className='w-[180px] h-[40px] bg-indigo-600 mt-3 text-white rounded-lg shadow-lg'>Update</button> : ""
                                        }
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
            

        </>
    )
}

export default Tourheader;