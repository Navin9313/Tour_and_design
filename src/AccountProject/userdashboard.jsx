import React, { useEffect, useState } from "react";
import { getAuth,onAuthStateChanged,signOut } from 'firebase/auth';
import { app } from './firebase';
import { useNavigate } from "react-router-dom";


const Userdashboard = () => {

    const navigate = useNavigate();

    const [user,setuser] = useState(null);
    const [userimg,setuserimg] = useState(()=>{
        const image = localStorage.getItem('registersavedata');
        return image ? JSON.parse(image) : [];
    })

    useEffect(()=>{
        const userdata = localStorage.getItem('currentuser');
        if(userdata){
            setuser(JSON.parse(userdata));
        }else{
            console.log("something error in user dashboard");
        }
    },[])

    function logout(){
        localStorage.removeItem('currentuser');
        navigate('/');
    }

    // const auth = getAuth(app);

    // useEffect(()=>{
    //     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    //         if (currentUser) {
    //           setuser(currentUser);
    //         } else {
    //           setuser(null); 
    //         }
    //       });
      
    //       return () => unsubscribe();
    // },[])

    // function logout(){
    //     signOut(auth)
    //     .then(()=>{
    //         console.log("Log out user");
    //         navigate('/');
    //     })
    //     .catch(()=>console.log("Something went wrong in log out"))
    // }


    return(
        <div>
            <h2>Dashboard</h2>
            {
                userimg && (
                    <img src={userimg.profileimg} className="w-[60px] h-[60px] rounded-full p-2 mt-2"></img>
                )
            }
            {user ? (
            <div>
                <p><strong>Welcome:</strong> {user.email}</p>
                <p><strong>User ID:</strong> {user.uid}</p>
                <p><strong>Last Login :</strong> {user.lastlogin}</p>
                <button className="btn btn-danger" onClick={logout}>Log Out</button>
            </div>
            ) : (
            <p>No user is signed in.</p>
            )}
        </div>
    )
}
 
export default Userdashboard;
