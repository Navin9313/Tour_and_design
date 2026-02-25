import React, { useState } from 'react';
import Head from './header2';
import axios from 'axios';

const AddReview = () => {

    const [photo,setphoto] = useState('');
    const [name,setname] = useState('');
    const [msg,setmsg] = useState('');

    const add = async () =>{
        try {
            const information = {
                photo:photo,
                name:name,
                msg:msg
            }

            const response = await axios.post(`https://userdashboard-b06c3-default-rtdb.firebaseio.com/review.json`,information);
            console.log(response.value);

            setphoto('');
            setname('');
            setmsg('');

        } catch (error) {
            console.log("error in add review",error);
        }
    }

    return(
        <div>
            <Head />
            <div className='inn'>
                <div className='card mx-auto' style={{width:"700px"}}>
                    <div className='card-body'>
                        <div className="row p-2">
                            <div className="col">
                                <label>Photo : </label>
                                <input className="form-control" value={photo} onChange={(e)=>setphoto(e.target.value)}></input>  
                            </div>
                        </div>
                        <div className="row p-2">
                            <div className="col">
                                <label>Name : </label>
                                <input className="form-control" value={name} onChange={(e)=>setname(e.target.value)} placeholder="Enter Name..."></input>    
                            </div>
                        </div>
                        <div className="row p-2">
                            <div className="col">
                                <label>Message : </label>
                                <input className="form-control" value={msg} onChange={(e)=>setmsg(e.target.value)} placeholder="Enter Message..."></input>
                            </div>
                        </div>
                        <div className="row p-2">
                            <div className="col">
                                <button className="w-full bg-black hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300" onClick={add}>Register</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddReview;