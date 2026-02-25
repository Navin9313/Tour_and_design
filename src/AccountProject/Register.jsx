import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from './comlogo.png';
import { getAuth,createUserWithEmailAndPassword } from 'firebase/auth';
import { app } from './firebase';

// const auth = getAuth(app);

const Registration = () => {

    // const [email,setemail] = useState('');
    // const [password,setpassword] = useState('');

    // const Registeruser = () => {
    //     createUserWithEmailAndPassword(auth,email,password).then((value)=>console.log("User Register Successfully !",value))
    //     navigate('/');
    // }

    const [profileimg,setprofileimg] = useState('');
    const [email,setemail] = useState('');
    const [password,setpassword] = useState('');
    const [registerdata,setregisterdata] = useState(()=>{
        const registersave = localStorage.getItem('registersavedata');
        return registersave ? JSON.parse(registersave) : [];
    });

    const navigate = useNavigate();

    function setProfle(e){
        const file = e.target.files[0];
        if(file){
            const reader = new FileReader;
            reader.onloadend = () => {
                setprofileimg(reader.result);
            }
            reader.readAsDataURL(file);
        }
    }

    function savedata(){
        const registerinformation = {
            email:email,
            password:password,
            profileimg:profileimg
        }

        let arr;
        arr = [...registerdata,registerinformation];
        setregisterdata(arr);
        localStorage.setItem('registersavedata',JSON.stringify(arr));

        setemail('');
        setpassword('');
    }

    function login(){
        navigate('/');
    }

    return(
        <div className="register_body">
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

                    <div className="row p-2">
                        <div className="col">
                            <label>Profile Photo : </label>
                            <input type="file" className="form-control" placeholder="Enter Profile Photo.." accept="image/*" onChange={setProfle}></input>
                            {
                                profileimg && (
                                    <img src={profileimg} className="mt-2 w-[60px] h-[60px] p-2 rounded-full"></img>
                                )
                            }
                        </div>
                    </div>
                    <div className="row p-2">
                        <div className="col">
                            <label>Email : </label>
                            <input className="form-control" placeholder="Enter Email.." value={email} onChange={(e)=>setemail(e.target.value)}></input>
                        </div>
                    </div>
                    <div className="row p-2">
                        <div className="col">
                            <label>Password : </label>
                            <input className="form-control" placeholder="Enter Password..." value={password} onChange={(e)=>setpassword(e.target.value)}></input>
                        </div>
                    </div>
                    <div className="row p-2">
                        <div className="col">
                            <button className="w-full bg-black hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300" onClick={savedata}>Register</button>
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

export default Registration;