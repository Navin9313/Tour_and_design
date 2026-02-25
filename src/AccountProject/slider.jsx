import React, { useState,useEffect } from "react";
import { NavLink } from "react-router-dom";
import { gsap } from "gsap";

const Slider = () => {

    const [on,seton] = useState(false);

    useEffect(()=>{
      gsap.fromTo(".aside",{
        x:-200,
        opacity:0,
      },{
        x:0,
        opacity:1,
        duration:2,
        ease:'back.out',
      })
    },[])

    return(

        <aside className="aside">
      <div className="logo">
        <i className="fa-brands fa-wordpress"></i>
        {/* <i class="fa-brands fa-bluesky"></i> */}
      </div>

      <nav className="menu">
        <ul>
          {/* Dashboard */}
          
          <li><h5 className="title">Dashboard</h5></li>
          <NavLink to="/dashboard" className="nav-link">
            <li className="title-part-1 ">
                <i className="fa-solid fa-house me-2"></i>
                <span className={on ? "active nav-link" : ""} onClick={()=>{seton(!on)}}>Overview</span>
            </li>
          </NavLink>

          {/* Master */}
          <li><h5 className="title">Master</h5></li>
          <NavLink to="/account" className="nav-link">
            <li className="title-part">
                <h6>Account Master</h6>
                <i className="fa-solid fa-arrow-right"></i>
            </li>
          </NavLink>
          <NavLink to="/display" className="nav-link">
            <li className="title-part">
                <h6>Item Master</h6>
                <i className="fa-solid fa-arrow-right"></i>
            </li>
          </NavLink>
          

          {/* Transactions */}
          <li><h5 className="title">Transactions</h5></li>
          <NavLink to="/product" className="nav-link">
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

        // <div>
        //     <div className="row slider-main">
        //         <div className="col-lg-2">
        //             <div className="logo">
        //                 <i className="fa-brands fa-wordpress"></i>
        //             </div>
        //             <div className="menu">
        //                 <ul>
        //                     <li>
        //                         <h5 className="title">DashBoard</h5>
        //                     </li>
        //                     {/* <li className="title-part-1 custom-dropdown" onClick={Open}>
        //                         <i className="fa-solid fa-house"></i>
        //                         <h6>Overview</h6>
        //                         {dropdown && (
        //                             <ul className="custom-dropdown-menu">
        //                                 <li><a href="#">Normal</a></li>
        //                                 <li><a className="active" href="#">Active</a></li>
        //                                 <li><a className="disabled" href="#">Disabled</a></li>
        //                                 </ul>
        //                             )}
                                
        //                     </li> */}
        //                      <li class="title-part dropdown dropend">
        //                         <a href="#" class=" dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
        //                             <i class="fa-solid fa-house me-2"></i>
        //                             <span>Overview</span>
        //                         </a>
        //                         <ul class="dropdown-menu">
        //                             <li><a class="dropdown-item" href="#">Normal</a></li>
        //                             <li><a class="dropdown-item active" href="#">Active</a></li>
        //                             <li><a class="dropdown-item disabled" href="#">Disabled</a></li>
        //                         </ul>
        //                     </li>
                                            
        //                     <li>
        //                         <h5 className="title">Master</h5>
        //                     </li>
        //                     <li className="title-part">
        //                         <h6>Account Master</h6>
        //                         <i className="fa-solid fa-arrow-right"></i>
        //                     </li>
        //                     <li className="title-part">
        //                         <h6>Item Master</h6>
        //                         <i className="fa-solid fa-arrow-right"></i>
        //                     </li>
                            
                            
        //                     <li>
        //                         <h5 className="title">Transactions</h5>
        //                     </li>
        //                     <li className="title-part">
        //                         <h6>Sales</h6>
        //                         <i className="fa-solid fa-arrow-right"></i>
        //                     </li>
        //                     <li className="title-part">
        //                         <h6>Purchase</h6>
        //                         <i className="fa-solid fa-arrow-right"></i>
        //                     </li>
        //                     <li className="title-part">
        //                         <h6>Expenses</h6>
        //                         <i className="fa-solid fa-plus"></i>
        //                     </li>
                            
                            
        //                     <li>
        //                         <h5 className="title">Core accounting</h5>
        //                     </li>
        //                     <li className="title-part">
        //                         <h6>Receipt</h6>
        //                         <i className="fa-solid fa-plus"></i>
        //                     </li>
        //                     <li className="title-part">
        //                         <h6>Payment</h6>
        //                         <i className="fa-solid fa-plus"></i>
        //                     </li>
        //                     <li className="title-part">
        //                         <h6>Contra Entry</h6>
        //                         <i className="fa-solid fa-plus"></i>
        //                     </li>
        //                     <li className="title-part">
        //                         <h6>Bank Reconciliation</h6>
        //                     </li>
        //                     <li className="title-part">
        //                         <h6>Journal</h6>
        //                         <i className="fa-solid fa-arrow-right"></i>
        //                     </li>
                            
                            
        //                     <li>
        //                         <h5 className="title">Inventory</h5>
        //                     </li>
        //                     <li className="title-part">
        //                         <h6>Stock Adjustment</h6>
        //                         <i className="fa-solid fa-plus"></i>
        //                     </li>
        //                     <li className="title-part">
        //                         <h6>Stock Journal</h6>
        //                         <i className="fa-solid fa-plus"></i>
        //                     </li>
                            
                            
        //                     <li>
        //                         <h5 className="title">Business review</h5>
        //                     </li>
        //                     <li className="title-part">
        //                         <h6>Reports</h6>
        //                     </li>
        //                     <li className="title-part">
        //                         <h6>GST Compliance</h6>
        //                     </li>
                            
        //                 </ul>
        //             </div>
        //        </div>
        //     </div>
        // </div>
    )
}

export default Slider;



