import React from 'react';
import Update from './top100';
import { increment,decrement } from './counter'
import { useDispatch } from 'react-redux';

const Learn = () => {

    const dispatch = useDispatch();

    return(
        <div className='mt-4'>
            <Update />
            <div className='mt-3 gap-3'>
                <button className='btn btn-danger' onClick={()=>dispatch(increment())}>Increment</button>
                <button className='btn btn-primary' onClick={()=>dispatch(decrement())}>Decrement</button>
            </div>
        </div>
    )
} 

export default Learn;