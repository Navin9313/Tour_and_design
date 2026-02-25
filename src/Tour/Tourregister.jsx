import React, { useState } from 'react';
import logo from './comlogo.png';
import { getAuth,createUserWithEmailAndPassword } from 'firebase/auth';
import { app } from './firebase';
import { useNavigate } from 'react-router-dom';

const auth = getAuth(app);

const TourRegister = () => {

    const [email,setemail] = useState('');
    const [pass,setpass] = useState('');
    const navigate = useNavigate();
    const [emailerror,setemailerror] = useState('');
    const [passworderror,setpassworderror] = useState('');

    const Registeration = () => {
        if(email == "" || pass == ""){
            setemailerror("Enter Valid Email..");
            setpassworderror("Enter Password...");
            return;
        }

        createUserWithEmailAndPassword(auth,email,pass).then((value)=>console.log("User Registration is successfully",value))
        navigate('/login');
    }

    const login  = () => {
        navigate('/login');
    }

    return(
        <div className='register_body'>
            <div className="register card">
                <div className="card-body">

                    <div className="logo">
                        <div className="row">
                            <div className="col">
                                <img src={logo}></img>
                            </div>
                        </div>  
                    </div>

                    <div className="row p-2">
                        <div className="col">
                            <h3>Registration</h3>
                        </div>
                    </div>

                    {/* <div className="row p-2">
                        <div className="col">
                            <label>Profile Photo : </label>
                            <input type="file" className="form-control" placeholder="Enter Profile Photo.." accept="image/*"></input>
                        </div>
                    </div> */}
                    <div className="row p-2">
                        <div className="col">
                            <label>Email : </label>
                            <input className="form-control" value={email} onChange={(e)=>setemail(e.target.value)} placeholder="Enter Email.."></input>
                            { emailerror && <p className='text-red-900'>{emailerror}</p> }
                        </div>
                    </div>
                    <div className="row p-2">
                        <div className="col">
                            <label>Password : </label>
                            <input className="form-control" value={pass} onChange={(e)=>setpass(e.target.value)} placeholder="Enter Password..."></input>
                            { passworderror && <p className='text-red-900'>{passworderror}</p> }
                        </div>
                    </div>
                    <div className="row p-2">
                        <div className="col">
                            <button className="w-full bg-black hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300" onClick={Registeration}>Register</button>
                        </div>
                    </div>
                    <div className="row p-2">
                        <div className="col">
                            <p>Already have an account? <a onClick={login}>click Login</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TourRegister;