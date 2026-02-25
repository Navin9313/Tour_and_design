import React, { useState } from 'react';

const Addincome = () => {

    const [date,setdate] = useState('');
    const [des,setdes] = useState('');
    
    const [amount,setamount] = useState('');
    const [source,setsource] = useState('');
    
    const [store,setstore] = useState(()=>{
        const row = localStorage.getItem('addincome');
        return row ? JSON.parse(row) : [];
    });

    function Submit(){
        const infor = {
            date:date,
            description:des,
            amount:amount,
            source:source,
        }

        let array2;

        array2 = [...store,infor];
        setstore(array2);
        localStorage.setItem('addincome',JSON.stringify(array2));

        setdate('');
        setdes('');
        setamount('');
        setsource('');
    }

    return(
        <div className='card shadow-lg p-3 mt-3 addincome'>
            <div className='row res'>
                <div className='col'>
                    <label>Date : </label>
                    <input type='date' value={date} onChange={(e)=>setdate(e.target.value)} className='form-control'></input>
                </div>
            </div>
            <div className='row res'>
                <div className='col'>
                    <label>Description : </label>
                    <input type='text' value={des} onChange={(e)=>setdes(e.target.value)} className='form-control'></input>
                </div>
            </div>
            <div className='row res'>
                <div className='col'>
                    <label>Amount : </label>
                    <input type='text' value={amount} onChange={(e)=>setamount(e.target.value)} className='form-control'></input>
                </div>
            </div>
            <div className='row res'>
                <div className='col'>
                    <label>Source : </label>
                    <input value={source} onChange={(e)=>setsource(e.target.value)} className='form-control'></input>
                </div>
            </div>
            <div className='row res'>
                <div className='col'>
                    <button className='btn btn-danger' onClick={Submit}>Submit</button>
                </div>
            </div>
        </div>
    )
}

export default Addincome;
