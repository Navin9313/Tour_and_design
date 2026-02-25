import React from 'react';
import { useSelector,useDispatch } from 'react-redux';
import { removetocart } from './addcounter';

const Displayamount = () => {

    const select = useSelector((state) => state.addcart.value);
    const items = useSelector((state) => state.addcart.cartitem);
    const check = useDispatch();

    return(
        <div>
            {/* <div className='row'>
                <div className='col'>
                    <h3 className='bg-danger text-white text-center p-3'>{select}</h3>
                </div>
            </div> */}
            <div className='row'>
                <div className='col'>
                    <table className='table table-hover'>
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Image</th>
                                <th>Product Name</th>
                                <th>Price</th>
                                <th>Delete</th>
                            </tr>
                        </thead>
                        <tbody>  
                            {
                                items.map((val,i)=>{
                                    return <tr>
                                        <td>{i + 1}</td>
                                        <td><img src={val.url} alt={val.title} style={{width:"100px",height:"100px"}}></img></td>
                                        <td>{val.title}</td>
                                        <td>{val.value}</td>
                                        <td>
                                            <button className='btn btn-danger btn-sm' onClick={()=>check(removetocart(val))}>Remove</button>
                                        </td>
                                    </tr>
                                })
                            }
                        </tbody>
                    </table>
                </div>
            </div>
            <div className='row'>
                <div className='col'>
                    <h3 className='p-3'>Total : ${select}</h3>
                </div>
            </div>
        </div>
    )
}

export default Displayamount;