import React, { useState } from 'react';
import Head from './header2';
import axios from 'axios';
import { storage } from '../AccountProject/firebase';
import { ref,uploadBytes,getDownloadURL } from 'firebase/storage';

const Inserthotel = () => {

    const [addimg,setaddimg] = useState('');
    const [addname,setaddname] = useState('');
    const [addprice,setaddprice] = useState('');
    const [addmember,setaddmember] = useState('');

    // async function converturl(e){
    //     const file = e.target.files[0];
    //     if(file){
    //         // const reader = new FileReader();
    //         // reader.onloadend = () => {
    //         //     setimg(reader.result);
    //         // }
    //         // reader.readAsDataURL(file);

    //         // const preview = URL.createObjectURL(file);
    //         // setaddimg(preview);

    //         const storageref = ref(storage,`hotels/hotelimg`);
    //         await uploadBytes(storageref,file);
    //         const downloadurl = await getDownloadURL(storageref);
    //         setaddimg(downloadurl);
    //     }
    // }

    const inserthotel = async() => {

        const information = {
            img:addimg,
            name:addname,
            price:addprice,
            member:addmember
        }

        const response = await axios.post(`https://userdashboard-b06c3-default-rtdb.firebaseio.com/Hotel.json`,information);
        console.log(response.data);

        setaddimg('');
        setaddname('');
        setaddprice('');
        setaddmember('');
    }

    
    return(
        <div>
            <Head/>
            <div className="inn ">
                <div className='card mx-auto' style={{width:"600px"}}>
                    <div className='card-body'>
                        <div className='row mt-3'>
                            <div className='col'>
                                <h2 className='text-center'>Hotel Registration</h2>
                            </div>
                        </div>
                        <div className='row mt-3'>
                            <div className='col'>
                                <label htmlFor="">Hotel Photo :</label>
                                <input type="text" value={addimg} onChange={(e)=>setaddimg(e.target.value)} className='form-control'/>
                                {/* <input type="file" accept="image/*" onChange={converturl} className='form-control'/> */}
                                { addimg ? <img src={addimg} className='w-[60px] h-[60px]'></img> : "No photo added..." }
                            </div>
                        </div>
                        <div className='row mt-3'>
                            <div className='col'>
                                <label htmlFor="">Hotel Name :</label>
                                <input type="text" value={addname} onChange={(e)=>setaddname(e.target.value)} className='form-control'/>
                            </div>
                        </div>
                        <div className='row mt-3'>
                            <div className='col'>
                                <label htmlFor="">Price :</label>
                                <input type="number" value={addprice} onChange={(e)=>setaddprice(e.target.value)} className='form-control'/>
                            </div>
                        </div>
                        <div className='row mt-3'>
                            <div className='col'>
                                <label htmlFor="">Member :</label>
                                <input type="number" value={addmember} onChange={(e)=>setaddmember(e.target.value)} className='form-control'/>
                            </div>
                        </div>
                        <div className='row mt-3 mb-3'>
                            <div className='col'>
                                <button className='bt w-full h-[40px] rounded-xl' onClick={inserthotel}>Submit</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
    )
}

export default Inserthotel;
