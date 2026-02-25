import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from './comlogo.png';
import { getAuth,signInWithEmailAndPassword } from 'firebase/auth';
import { app } from './firebase';

// const auth = getAuth(app);

const Login = () => {

    const navigate = useNavigate();
    const [email,setemail] = useState('');
    const [password,setpassword] = useState('');
    const [loading,setloading] = useState(false);
    const [checkuser,setcheckuser] = useState(()=>{
        const check = localStorage.getItem('registersavedata');
        return check ? JSON.parse(check) : [];
    })

    function Final(){

        if(email == "" && password == ""){
            alert("Enter Filed");
            return;
        }

        const Loginusercheck = checkuser.find((user)=>user.email === email && user.password === password);

        if(Loginusercheck){
            setloading(true);
            const data = {
                ...Loginusercheck,
                lastlogin:new Date()
            }

            localStorage.setItem('currentuser',JSON.stringify(data));

            setTimeout(()=>{
                setloading(false);
                navigate('/dashboard');
            },3000);

        
        }else{
            console.log("Invalid user try to login");
        }

    }

    if(loading){
       return <div className="bg-black w-full h-screen items-center">
            <h1 className="flex justify-center text-white text-[50px]">Loading...</h1>
        </div>
    }

    // const Loginuser = () => {
    //     signInWithEmailAndPassword(auth,email,password).then((value)=>console.log("User Login Successfully !",value)).catch((err)=>console.log("Something want wrong",err))
    //     navigate('/dashboard');
    // }

    function register(){
        navigate('/register');
    }

    function Facebooksignup(){
        let facebook = window.confirm("You want sign up with Facebook.");
        if(facebook){
            console.log("Succesfully sign up with Facebook.");
        }else{
            console.log("Some error in sign up with Facebook.");
        }
    }

    return(
        <div className="loginform">
            <div className="card p-1 shadow-lg card-login">
                <div className="card-body">

                    <div className="logo">
                        <div className="row">
                            <div className="col">
                                <img src={logo} alt="logo" />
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
                        </div>
                    </div>
                    <div className="row p-2">
                        <div className="col">
                            <label>Password : </label>
                            <input placeholder="Enter Valid Password..." value={password} onChange={(e)=>setpassword(e.target.value)} className="form-control"></input>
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
                                onClick={Final}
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

                    <div className="row p-2 bt">
                        <div className="col">
                            <button className="w-full bg-white hover:bg-blue-800 text-black font-bold py-2 px-4 rounded-lg border-2"><i className="fa-brands fa-google google text-lg mr-2"></i>Sign up With Google</button>
                        </div>
                    </div>
                    <div className="row p-2 bt">
                        <div className="col">
                            <button className="w-full bg-white hover:bg-blue-500 text-black font-bold py-2 px-4 rounded-lg border-3" onClick={Facebooksignup}><i className="fa-brands fa-facebook text-blue-900 text-lg mr-2"></i>Sign up With Facebook</button>
                        </div>
                    </div>
                    <div className="row p-2">
                        <div className="col">
                            <p className="text-center">If you don't have Account ? <a onClick={register}>click Registration</a></p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Login;