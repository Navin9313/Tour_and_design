import React, { useState } from "react";
import logoo from './comlogo.png';
import { getAuth,signInWithEmailAndPassword,GoogleAuthProvider,signInWithPopup } from 'firebase/auth';
import { app } from './firebase';
import { useNavigate } from "react-router-dom";

const auth = getAuth(app);
const googleprovider = new GoogleAuthProvider();

const TourLogin = () => {

    const [email,setemail] = useState('');
    const [password,setpassword] = useState('');
    const [emailerror,setemailerror] = useState('');
    const [passworderror,setpassworderror] = useState('');

    const navigate = useNavigate();
    const [error,seterror] = useState(false);

    const LoginUser = () => {

        if(email == "" || password == ""){
            setemailerror("Enter Valid Email...");
            setpassworderror("Enter Password...");
            return;
        }

        if(error){
            seterror(true);
            signInWithEmailAndPassword(auth,email,password).then((value)=>console.log("User Login Successfully.",value));
            navigate('/main');
        }else{
            seterror(false);
            navigate('/login');
            alert("user is not registered")
        }
    }

    const SigninwithGoogle = () => {
        signInWithPopup(auth,googleprovider).then((value)=>console.log("Google Login Successfully.",value))
        navigate('/main');
    }

    return(
        <div className="loginform">
            <div className="card p-1 shadow-lg card-login">
                <div className="card-body">

                    <div className="logo">
                        <div className="row">
                            <div className="col">
                                <img src={logoo} alt="logo" />
                            </div>
                        </div>
                    </div>

                    <div className="header p-2">
                        <div className="row">
                            <div className="col">
                                <h3>Sign In</h3>
                            </div>
                        </div>
                    </div>

                    <div className="row p-2">
                        <div className="col">
                            <label>Email : </label>
                            <input id="name" placeholder="Enter Email..." value={email} onChange={(e)=>setemail(e.target.value)} className="form-control"></input>
                            { emailerror && <p className="text-red-900">{emailerror}</p>}
                        </div>
                    </div>
                    <div className="row p-2">
                        <div className="col">
                            <label>Password : </label>
                            <input placeholder="Enter Valid Password..." value={password} onChange={(e)=>setpassword(e.target.value)} className="form-control"></input>
                            { passworderror && <p className="text-red-900">{passworderror}</p> }
                        </div>
                    </div>
                    <div className="row p-2">
                        <div className="col ">
                            <input type="checkbox" className="form-check-input mr-2"/>
                            <label>I want to receive updates via email.</label>
                        </div>
                    </div>

                    <div className="row p-2">
                        <div className="col">
                            <button 
                                type="submit" 
                                className="w-full bg-black hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
                                onClick={LoginUser}
                                >
                                Submit
                            </button>
                        </div>
                    </div>

                    <div className="row p-2">
                        <div className="col">
                            <p className="text-center">or</p>
                        </div>
                    </div>

                    <div className="row p-2">
                        <div className="col">
                            <button className="w-full bg-white hover:bg-blue-800 text-black font-bold py-2 px-4 rounded-lg border-2" onClick={SigninwithGoogle}><i className="fa-brands fa-google google text-lg mr-2"></i>Sign up With Google</button>
                        </div>
                    </div>
                    <div className="row p-2">
                        <div className="col">
                            <button className="w-full bg-white hover:bg-blue-500 text-black font-bold py-2 px-4 rounded-lg border-3" ><i className="fa-brands fa-facebook text-blue-900 text-lg mr-2"></i>Sign up With Facebook</button>
                        </div>
                    </div>
                    <div className="row p-2">
                        <div className="col">
                            <p className="text-center">If you don't have Account ? <a>click Registration</a></p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default TourLogin;