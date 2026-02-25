import React, { useEffect, useState } from 'react';
import Head from './header2';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';

const Filterd = () => {

    const { state } = useLocation();
    const hotellist = state?.hotellist || [];
    const navigate = useNavigate();

    const [one,setone] = useState('');
    const [two,settwo] = useState('');
    const [filterprize,setfilterprize] = useState([]);
    const [toggle,settoggle] = useState(false);

    function but(){
        settoggle(!toggle);
    }

    useEffect(()=>{
        if(one){
            const filterone = hotellist.filter((val)=>{
                return val.price == "2000"
        })
            console.log(filterone,"2000 price hotel");
            setfilterprize(filterone);
        }else{
            setfilterprize([]);
        }
    },[one]);

    useEffect(()=>{
        if(two){
            const filtertwo = hotellist.filter((val)=>{
                return val.price == "4000";
            })
            console.log(filtertwo,"4000 price hotel");
            setfilterprize(filtertwo);
        }else{
            setfilterprize([]);
        }
    },[two])

    return(
        <div>
            <Head />
            <div className="h-[100vh] py-10 inn">
                <div className='row'>
                    <div className={toggle ? "col-lg-9" : "col-lg-11"}>
                        <div className='row'>
                            <div className="col mb-10">
                                <h2 className="text-[40px] font-bold">Available Hotels</h2>
                                <p className="text-gray-600">
                                    Find your perfect stay from the filtered list of hotels based on your criteria.
                                </p>
                            </div>
                            <div className='col'>
                                <button className='btn btn-danger btn-sm' onClick={but}>Move</button>
                            </div>
                        </div>
                        <div className='row'>
                            <div className="col">
                                {
                                    hotellist.length === 0 ? (
                                        <p className="text-xl text-gray-700">No hotels match your search.</p>
                                    ) : one ? (
                                        filterprize.map((val,i)=>(
                                            <div className='row'>
                                                <div className='col'>
                                                    <div key={i} className='card w-[full] rounded-lg mb-4'>
                                                        <div className='card-body'>
                                                            <div className='row'>
                                                                <div className='col-sm-4'>
                                                                    <img src={val.img} alt={val.name} className='w-[280px] h-[200px] object-cover'/>
                                                                </div>
                                                                <div className='col-sm-8'>
                                                                    <p className='font-semibold text-[30px]'>{val.name}</p>
                                                                    <p className='text-gray-700 font-medium text-[20px]'>₹{val.price} / night</p>
                                                                    <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700" onClick={()=>navigate(`/payment?price=${val.price}`)}>
                                                                        Book Now
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : two ? (
                                        filterprize.map((val,i)=>(
                                            <div className='row'>
                                                <div className='col'>
                                                    <div key={i} className='card w-[full] rounded-lg mb-4'>
                                                        <div className='card-body'>
                                                            <div className='row'>
                                                                <div className='col-sm-3'>
                                                                    <img src={val.img} alt={val.name} className='w-[full]  object-cover'/>
                                                                </div>
                                                                <div className='col-sm-9'>
                                                                    <p className='font-semibold text-[30px]'>{val.name}</p>
                                                                    <p className='text-gray-700 font-medium text-[20px]'>₹{val.price} / night</p>
                                                                    <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700" onClick={()=>navigate(`/payment?price=${val.price}`)}>
                                                                        Book Now
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : hotellist.map((val,i)=>(
                                        <div className='row'>
                                            <div className='col'>
                                                <div key={i} className='card w-[full] rounded-lg mb-4'>
                                                    <div className='card-body'>
                                                        <div className='row'>
                                                            <div className='col-sm-4'>
                                                                <img src={val.img} alt={val.name} className='w-[280px] h-[200px] object-cover'/>
                                                            </div>
                                                            <div className='col-sm-8'>
                                                                <p className='font-semibold text-[30px]'>{val.name}</p>
                                                                <p className='text-gray-700 font-medium text-[20px]'>₹{val.price} / night</p>
                                                                <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700" onClick={()=>navigate(`/payment?price=${val.price}`)}>
                                                                    Book Now
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    </div>

                    <div className={toggle ? "col-lg-3 hotelfilter hidden lg:block" : "col-lg-1"}>
                        <div className='row'>
                            <div className='col'>
                                <div className='bg-white border border-blue-600 shadow-lg'>
                                    <div className='p-3 '>
                                        <h3>Filter By Prize</h3>
                                        <input type="checkbox" className='form-check-input' value={one} onChange={(e)=>setone(e.target.checked)}/>  ₹2000
                                        <br />
                                        <input type="checkbox" className='form-check-input' value={two} onChange={(e)=>settwo(e.target.checked)}/> ₹4000
                                        <br />
                                        <input type="checkbox" className='form-check-input' /> ₹5000
                                        <br />
                                        <input type="checkbox" className='form-check-input'/> ₹6000
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Filterd;