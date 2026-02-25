import React, { useState } from 'react';
import data from './informationproduct';
import Displayamount from './displayamount';
import { useDispatch } from 'react-redux';
import { addtocart,removetocart } from './addcounter';

const Product = () => {

    const [search,setsearch] = useState('');

    const filterdata = data.filter((val) => val.title.toLowerCase().includes(search.toLowerCase()));
    console.log(filterdata);

    const dispatch = useDispatch();

    function Add(prize){
        dispatch(addtocart(prize));
        // alert(`${item} is add in your watchlist...`);
    }

    function Remove(prize){
        dispatch(removetocart(prize));
        // alert(`${item} is remove from your watchlist...`);
    }

    return(
        <div className='mt-3 p-4 shadow-lg'>
            <div className='row'>
                <div className='col'>
                <input type='search' placeholder='Search item...' value={search} onChange={(e)=>setsearch(e.target.value)} style={{width:"400px",border:"2px solid pink"}} className='form-control'></input>
                </div>
            </div>
            <div className='row'>
                {
                    
                    filterdata.map((val,i)=>{
                        return <div className='col-12 col-lg-3'>
                            <div className='card' key={i} style={{padding:"20px",margin:"10px",height:"500px"}}>
                                <img src={val.url} alt={val.title} style={{width:"100%",height:"200px"}}></img>
                                <div className='card-body'>
                                    <h3>Product : {val.title}</h3>
                                    <h3>Prize : {val.value}</h3>
                                    <div className='row'>
                                        <div className='col-12'>
                                            <button className='btn btn-primary w-full' onClick={()=>Add(val)}>Add to cart</button>
                                        </div>
                                        <div className='col-12 mt-2'>
                                            <button className='btn btn-danger w-full' onClick={()=>Remove(val)}>Remove to cart</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>      
                    })   
                }
            </div>
        </div>
    )
}

export default Product;