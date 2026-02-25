import React, { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import  Displayamount from '../learn/displayamount'; 

const Header = () => {

    const navigate = useNavigate();

    function Userdashboard(){
        navigate('/userdashboard');
    }
   

    useEffect(()=>{
        gsap.fromTo(".headerbar",{
            y:50,
            opacity:0,
            ease:'bounce.in',
        },{
            y:0,
            opacity:1,
            duration:2,
            ease:'back.in',
        })
    },[])

    return(
        <div>
            <header className='grid grid-cols-[40%_auto] shadow-lg headerbar'>
                <div className='header-first'>
                    <i className="fa-solid fa-bars flex xl:hidden" data-bs-toggle="offcanvas" data-bs-target="#demo"></i>
                    <i className="fa-solid fa-magnifying-glass" data-bs-toggle="modal" data-bs-target="#exampleModal"></i>
                </div>
                <div className='header-second '>
                    <i className="fa-solid fa-bell text-xl cursor-pointer"></i>
                    <i className="fa-solid fa-gear text-xl cursor-pointer"></i>
                    <i class="fa-solid fa-heart text-xl cursor-pointer" data-bs-toggle="modal" data-bs-target="#exampleModa2"></i>
                    <i className="fa-solid fa-user text-xl cursor-pointer" onClick={Userdashboard}></i>
                </div>
        </header>

        {/* <div className='offcanvas offcanvas-top' tabIndex="-1" id='offcanvastop' aria-labelledby="offcanvasTopLabel">
            <div className='offcanvas-header'>
                <h5>Search...</h5>
                <button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div className='offcanvas-body'>
                <input className='form-control' placeholder='Search..'></input>
            </div>
        </div> */}


        <div className='modal fade' id="exampleModa2" tabIndex="-1"  aria-labelledby="exampleModalLabel" aria-hidden="true" >
            <div className='modal-dialog modal-lg'>
                <div className='modal-content'>

                    <div className='modal-header'>
                        <h4 className='modal-title'>Watch List....</h4>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div className='modal-body'>

                        <Displayamount />
                    </div>
                    <div className='modal-footer'>
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button type="button" class="btn btn-primary">Save changes</button>
                    </div>

                </div>
            </div>
        </div>


        <div className='modal fade' id="exampleModal" tabIndex="-1"  aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className='modal-dialog'>
                <div className='modal-content'>
                    <div className='modal-header'>
                        <h4 className='modal-title'>Search..</h4>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div className='modal-body'>
                        <input className='form-control' placeholder='Search..'></input>
                    </div>
                    <div className='modal-footer'>
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button type="button" class="btn btn-primary">Save changes</button>
                    </div>
                </div>
            </div>
        </div>

        <div className='offcanvas offcanvas-start' data-bs-scroll="true" data-bs-backdrop="false" id="demo">
            <aside className="">
                <div className='offcanvas-header'>
                    <div className='offcanvas-title'>
                        <div className="logo">
                            <i className="fa-brands fa-wordpress"></i>
                        </div>
                    </div>
                    <button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas"></button>
                </div>

                <nav className="menu">
                    <ul>
                    {/* Dashboard */}
                    <li><h5 className="title">Dashboard</h5></li>
                    <li className="title-part dropdown dropend">
                        <a href="#" className="dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                        <i className="fa-solid fa-house me-2"></i>
                        <span>Overview</span>
                        </a>
                        <ul className="dropdown-menu">
                        <li><a className="dropdown-item" href="#">Normal</a></li>
                        <li><a className="dropdown-item active" href="#">Active</a></li>
                        <li><a className="dropdown-item disabled" href="#">Disabled</a></li>
                        </ul>
                    </li>

                    {/* Master */}
                    <li><h5 className="title">Master</h5></li>
                    <NavLink to="/account">
                        <li className="title-part">
                            <h6>Account Master</h6>
                            <i className="fa-solid fa-arrow-right"></i>
                        </li>
                    </NavLink>
                    <NavLink to="/display">
                        <li className="title-part">
                            <h6>Item Master</h6>
                            <i className="fa-solid fa-arrow-right"></i>
                        </li>
                    </NavLink>
                    

                    {/* Transactions */}
                    <li><h5 className="title">Transactions</h5></li>
                    <NavLink to="/product">
                        <li className="title-part"><h6>Sales</h6><i className="fa-solid fa-arrow-right"></i></li>
                    </NavLink>
                    <li className="title-part"><h6>Purchase</h6><i className="fa-solid fa-arrow-right"></i></li>
                    <li className="title-part"><h6>Expenses</h6><i className="fa-solid fa-plus"></i></li>

                    {/* Core Accounting */}
                    <li><h5 className="title">Core Accounting</h5></li>
                    <li className="title-part"><h6>Receipt</h6><i className="fa-solid fa-plus"></i></li>
                    <li className="title-part"><h6>Payment</h6><i className="fa-solid fa-plus"></i></li>
                    <li className="title-part"><h6>Contra Entry</h6><i className="fa-solid fa-plus"></i></li>
                    <li className="title-part"><h6>Bank Reconciliation</h6></li>
                    <li className="title-part"><h6>Journal</h6><i className="fa-solid fa-arrow-right"></i></li>

                    {/* Inventory */}
                    <li><h5 className="title">Inventory</h5></li>
                    <li className="title-part"><h6>Stock Adjustment</h6><i className="fa-solid fa-plus"></i></li>
                    <li className="title-part"><h6>Stock Journal</h6><i className="fa-solid fa-plus"></i></li>

                    {/* Business Review */}
                    <li><h5 className="title">Business Review</h5></li>
                    <li className="title-part"><h6>Reports</h6></li>
                    <li className="title-part"><h6>GST Compliance</h6></li>
                    </ul>
                </nav>
            </aside>

        </div>


    </div>
        



        // <header className="header-color py-2">
        //     <div className="row align-items-center">
        //         {/* Left Section */}
        //         <div className="col-lg-6">
        //             <div className="header-first d-flex align-items-center gap-3">
        //                 <span><i className="fa-solid fa-bars"></i></span>
        //                 <span><i className="fa-solid fa-file"></i></span>
        //                 <span><i className="fa-regular fa-eye"></i></span>

        //                 {/* Company Dropdown */}
        //                 <div className="dropdown">
        //                     <button
        //                         className="btn btn-primary dropdown-toggle"
        //                         type="button"
        //                         data-bs-toggle="dropdown"
        //                         aria-expanded="false"
        //                     >
        //                         Demo Company
        //                     </button>
        //                     <ul className="dropdown-menu">
        //                         <li><h5 className="dropdown-header">Dropdown header 1</h5></li>
        //                         <li><a className="dropdown-item" href="#">Link 1</a></li>
        //                         <li><a className="dropdown-item" href="#">Link 2</a></li>
        //                         <li><a className="dropdown-item" href="#">Link 3</a></li>
        //                         <li><h5 className="dropdown-header">Dropdown header 2</h5></li>
        //                         <li><a className="dropdown-item" href="#">Another link</a></li>
        //                     </ul>
        //                 </div>

        //                 <button className="btnn ms-3">Register for Free</button>
        //             </div>
        //         </div>

        //         {/* Search Icon */}
        //         <div className="col-lg-1 text-center">
        //             <i className="fa-solid fa-magnifying-glass"></i>
        //         </div>

        //         {/* Right Section */}
        //         <div className="col-lg-5 d-flex justify-content-end align-items-center">
        //             {/* Help Dropdown */}
        //             <div className="dropdown me-3">
        //                 <button
        //                     className="btn btn-success dropdown-toggle"
        //                     type="button"
        //                     data-bs-toggle="dropdown"
        //                     aria-expanded="false"
        //                 >
        //                     <i className="fa-solid fa-headphones me-2"></i> Need Help
        //                 </button>
        //                 <ul className="dropdown-menu">
        //                     <li><h5 className="dropdown-header">Dropdown header 1</h5></li>
        //                     <li><a className="dropdown-item" href="#">Link 1</a></li>
        //                     <li><a className="dropdown-item" href="#">Link 2</a></li>
        //                     <li><a className="dropdown-item" href="#">Link 3</a></li>
        //                     <li><h5 className="dropdown-header">Dropdown header 2</h5></li>
        //                     <li><a className="dropdown-item" href="#">Another link</a></li>
        //                 </ul>
        //             </div>

        //             {/* Header Icons */}
        //             <div className="header-icon d-flex gap-3">
        //                 <span><i className="fa-regular fa-lightbulb"></i></span>
        //                 <span><i className="fa-regular fa-keyboard"></i></span>
        //                 <span><i className="fa-solid fa-bell"></i></span>
        //                 <span><i className="fa-regular fa-user"></i></span>
        //             </div>
        //         </div>
        //     </div>
        // </header>

        // <div>
        //     <div className='row header-color'>
        //         <div className='col-lg-6'>
        //             <div className='header-first'>
        //                 <span><i class="fa-solid fa-bars"></i></span>
        //                 <span><i class="fa-solid fa-file"></i></span>
        //                 <span><i class="fa-regular fa-eye"></i></span>
        //                 <button className='btn btn-primary dropdown dropdown-toggle' data-bs-toggle="dropdown">
        //                     {/* <span className='bg-danger p-1'>2024-25</span>  Demo Company */}
        //                     Demo Company
        //                 </button>
        //                 <ul class="dropdown-menu">
        //                     <li><h5 class="dropdown-header">Dropdown header 1</h5></li>
        //                     <li><a class="dropdown-item" href="#">Link 1</a></li>
        //                     <li><a class="dropdown-item" href="#">Link 2</a></li>
        //                     <li><a class="dropdown-item" href="#">Link 3</a></li>
        //                     <li><h5 class="dropdown-header">Dropdown header 2</h5></li>
        //                     <li><a class="dropdown-item" href="#">Another link</a></li>
        //                 </ul>
        //                 <button className='btnn'>Register for Free</button>
        //             </div>
        //         </div>
        //         <div className='col-lg-1 header-main'>
        //             <i class="fa-solid fa-magnifying-glass"></i>
        //         </div>
        //         <div className='col-lg-5 header-last'>
        //             <button className='btn btn-success dropdown dropdown-toggle' data-bs-toggle="dropdown"><i class="fa-solid fa-headphones"></i> Need Help</button>
        //             <ul class="dropdown-menu">
        //                 <li><h5 class="dropdown-header">Dropdown header 1</h5></li>
        //                 <li><a class="dropdown-item" href="#">Link 1</a></li>
        //                 <li><a class="dropdown-item" href="#">Link 2</a></li>
        //                 <li><a class="dropdown-item" href="#">Link 3</a></li>
        //                 <li><h5 class="dropdown-header">Dropdown header 2</h5></li>
        //                 <li><a class="dropdown-item" href="#">Another link</a></li>
        //             </ul>
        //             <div className='header-icon'>
        //                 <span><i class="fa-regular fa-lightbulb"></i></span>
        //                 <span><i class="fa-regular fa-keyboard"></i></span>
        //                 <span><i class="fa-solid fa-bell"></i></span> 
        //                 <span><i class="fa-regular fa-user"></i></span>
        //             </div>
        //         </div>
        //     </div>
        // </div>
    )
}

export default Header;