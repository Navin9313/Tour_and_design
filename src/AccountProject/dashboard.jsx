import React, { useEffect, useState } from "react";
import Card from './card';
import LineCard from "./cardline";
import Cardmunim1 from "./card1munim";
import Cardmunim2 from "./cardmunim2";
import Cardmunim3 from "./cardmunim3";
import { gsap } from "gsap";
import data from "./data";


const Dashboard = () => {

    useEffect(()=>{
        gsap.fromTo(".h3",{
            x:600,
            opacity:0,
        },{
            x:0,
            opacity:1,
            duration:2,
            stagger:0.3
        })
    },[])

    // const detailcard = [
    //     {
    //         icon:"fa-solid fa-cart-shopping text-3xl text-white",
    //         value:34,
    //         title:"Total Sales",
            
    //     },
    //     {
    //         icon:"fa-solid fa-bag-shopping text-3xl text-white",
    //         value:34,
    //         title:"Total Purchase",
           
    //     },
    //     {
    //         icon:"fa-solid fa-coins text-3xl text-white",
    //         value:34,
    //         title:"Total Expenses",
    //         color:"bg-danger text-white",
           
    //     }
    // ]

    const quickaccess = [
        {
            icon:"fa-solid fa-bag-shopping",
            title:"Create Account"
        },
        {
            icon:"fa-solid fa-folder-closed",
            title:"Create Item"
        },
        {
            icon:"fa-solid fa-file-invoice",
            title:"Create Sales invoice"
        },
        {
            icon:"fa-solid fa-wallet",
            title:"Create Purchase Bill"
        },
        {
            icon:"fa-solid fa-receipt",
            title:"Create Receipt"
        },
        {
            icon:"fa-solid fa-coins",
            title:"Create Payment"
        },
        {
            icon:"fa-solid fa-wallet",
            title:"Create Expense"
        },
        {
            icon:"fa-solid fa-file-contract",
            title:"Create Countra"
        },
        {
            icon:"fa-solid fa-book-open",
            title:"Create Journal"
        }
    ]

    const [show,setshow] = useState(false);
    const visible = show ? quickaccess : quickaccess.slice(0,6);

    const [hide,sethide] = useState(false);

    return(
        <div>
            <div className="overview1">
                <div className="overview2">
                    <div className="ml-2">
                        <h3 className="h3">OverView</h3>
                    </div>
                    {/* <div className="dropdown">
                        <button className="btn btn-light p-1 w-24 border-3 dropdown-toggle" type="button" id="dropdownMenuButton1"  data-bs-toggle="dropdown" aria-expanded="false">Today</button>
                        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                            <li><a className="dropdown-item" href="#">Last 7 days</a></li>
                            <li><a className="dropdown-item" href="#">Last 30 days</a></li>
                            <li><a className="dropdown-item" href="#">Current month</a></li>
                            <li><a className="dropdown-item" href="#">Custom date</a></li>
                        </ul>
                    </div> */}
                    <div className="dropdown">
                        <button className={`btn btn-danger`} onClick={()=>sethide(!hide)}>{hide ? "hide" : "show"}</button>
                        <button
                            className="btn btn-light dropdown-toggle"
                            type="button"
                            id="dropdownMenuButton1"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            Today
                        </button>
                        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                            <li><a className="dropdown-item" href="#">Last 7 days</a></li>
                            <li><a className="dropdown-item" href="#">Last 30 days</a></li>
                            <li><a className="dropdown-item" href="#">Current month</a></li>
                            <li><a className="dropdown-item" href="#">Custom date</a></li>
                        </ul>
                    </div>

                </div>
            </div>

            <div className="overview1 card">
                <div className="overview2">
                    <div className="ml-2">
                        <h3 className="h3">OverView</h3>
                    </div>
                    <div className="dropdown">
                        <button
                            className="btn btn-light dropdown-toggle"
                            type="button"
                            id="dropdownMenuButton1"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            Today
                        </button>
                        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                            <li><a className="dropdown-item" href="#">Last 7 days</a></li>
                            <li><a className="dropdown-item" href="#">Last 30 days</a></li>
                            <li><a className="dropdown-item" href="#">Current month</a></li>
                            <li><a className="dropdown-item" href="#">Custom date</a></li>
                        </ul>
                    </div>
                </div>
                <div className="card-body">
                    <div className="row">
                        {
                            data.overview.map((val)=>{
                            return   <div className="col-12 col-lg-4">
                                        <Cardmunim1 color={val.color} icon={val.icon} value={hide ? val.value : "****"} title={val.title}/> 
                                    </div>
                            })
                        }
                    </div>   
                </div>
            </div>

            <div className="overview1 card">
                <div className="overview2">
                    <div className="ml-2">
                        <h3 className="h3">Revenue Projections</h3>
                    </div>
                    <div className="dropdown business">
                        <h5>Compared To 29 Apr 2025</h5>
                        <button
                            className="btn btn-light dropdown-toggle"
                            type="button"
                            id="dropdownMenuButton1"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            Today
                        </button>
                        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                            <li><a className="dropdown-item" href="#">Last 7 days</a></li>
                            <li><a className="dropdown-item" href="#">Last 30 days</a></li>
                            <li><a className="dropdown-item" href="#">Current month</a></li>
                            <li><a className="dropdown-item" href="#">Custom date</a></li>
                        </ul>
                    </div>
                </div>
                <div className="card-body">
                    <div className="row">
                        <div className="col-12 col-lg-6">
                            <Cardmunim2 value={hide ? "" : "****"}/>
                        </div>
                        <div className="col-12 col-lg-6">
                            <Cardmunim2 value={hide ? "" : "****"}/>
                        </div>
                    </div>
                </div>
            </div>


            <div className="overview1 card">
                <div className="overview2">
                    <div className="ml-2">
                        <h3 className="h3">Quick Access</h3>
                    </div>
                    <div>
                        <button className={`btn btn-primary ${show ? "animation" : "animation"}`} onClick={()=>setshow(!show)}>
                            { show ? "view less" : "view more" }
                        </button>
                    </div>
                </div>
                <div className={`card-body transition-container ${show ? "expanded" : "collapsed"}`}>
                    <div className="row">
                        {
                            visible.map((val,i)=>{
                                return <div className="col-12 col-sm-4 col-lg-2"> 
                                    <Cardmunim3 icon={val.icon} title={val.title} key={i} />
                                </div>
                            })
                        }
                    </div>
                </div>
            </div>

            <div className="card overview1">
                <div className="overview2">
                    <div>
                        <h3 className="h3">Total Available Income</h3>
                    </div>
                    <div className="dropdown">
                        <button
                            className="btn btn-light dropdown-toggle"
                            type="button"
                            id="dropdownMenuButton1"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            Today
                        </button>
                        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                            <li><a className="dropdown-item" href="#">Last 7 days</a></li>
                            <li><a className="dropdown-item" href="#">Last 30 days</a></li>
                            <li><a className="dropdown-item" href="#">Current month</a></li>
                            <li><a className="dropdown-item" href="#">Custom date</a></li>
                        </ul>
                    </div>
                </div>
                <div className="card-body">
                    <div className="row">
                        <div className="col-12 col-lg-6">
                            <Cardmunim1 color="bg-success text-white" icon="fa-solid fa-indian-rupee-sign text-xl text-white" value={hide ? 45 : "****"} title="Total income"/>
                        </div>  
                        <div className="col-12 col-lg-6">
                            <Cardmunim1 icon="fa-solid fa-store text-xl text-white" value={hide ? 42 : "****"} title="Total Available Stock on Hand"/>
                        </div>
                    </div>
                </div>
            </div>


            <div className="card overview1">
                <div className="overview2">
                    <div>
                        <h3 className="h3">Revenue Inflow</h3>
                    </div>
                    <div className="dropdown">
                        <button
                            className="btn btn-light dropdown-toggle"
                            type="button"
                            id="dropdownMenuButton1"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            Today
                        </button>
                        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                            <li><a className="dropdown-item" href="#">Last 7 days</a></li>
                            <li><a className="dropdown-item" href="#">Last 30 days</a></li>
                            <li><a className="dropdown-item" href="#">Current month</a></li>
                            <li><a className="dropdown-item" href="#">Custom date</a></li>
                        </ul>
                    </div>
                </div>
                <div className="card-body">
                    <div className="row">
                        {/* <div className="col-12 col-lg-6">
                            <Cardmunim1 icon="fa-solid fa-indian-rupee-sign text-xl text-white" value={hide ? 42 : "****"} title="Total Cash Collected"/>
                        </div>
                        <div className="col-12 col-lg-6">
                            <Cardmunim1 icon="fa-solid fa-store text-xl text-white" value={hide ? 42 : "****"} title="Total Cash Balance (As on)"/>
                        </div>
                        <div className="col-12 col-lg-6">
                            <Cardmunim1 icon="fa-solid fa-store text-xl text-white" value={hide ? 42 : "****"} title="Total Collection In Bank"/>
                        </div>
                        <div className="col-12 col-lg-6">
                            <Cardmunim1 icon="fa-solid fa-store text-xl text-white" value={hide ? 42 : "****"} title="Total Bank Balance (As on)"/>
                        </div> */}
                        {
                            data.revenueInflowToday.map((val,i)=>{
                                return <div className="col-12 col-lg-6">
                                    <Cardmunim1 key={i} color={val.color} icon={val.icon} value={hide ? val.value : "****"} title={val.title} />
                                </div>
                            })
                        }
                    </div>
                </div>
            </div>

            <div className="card overview1">
                <div className="overview2">
                    <div>
                        <h3 className="h3">Revenue Inflow</h3>
                    </div>
                    <div className="dropdown">
                        <button
                            className="btn btn-light dropdown-toggle"
                            type="button"
                            id="dropdownMenuButton1"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            Today
                        </button>
                        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                            <li><a className="dropdown-item" href="#">Last 7 days</a></li>
                            <li><a className="dropdown-item" href="#">Last 30 days</a></li>
                            <li><a className="dropdown-item" href="#">Current month</a></li>
                            <li><a className="dropdown-item" href="#">Custom date</a></li>
                        </ul>
                    </div>
                </div>
                <div className="card-body">
                    <div className="row">
                        {/* <div className="col-12 col-lg-6">
                            <Cardmunim1 icon="fa-solid fa-indian-rupee-sign text-xl text-white" value={hide ? 42 : "****"} title="Invoice Receivable"/>
                        </div>
                        <div className="col-12 col-lg-6">
                            <Cardmunim1 icon="fa-solid fa-store text-xl text-white" value={hide ? 42 : "****"} title="Expected Receivable"/>
                        </div>
                        <div className="col-12 col-lg-6">
                            <Cardmunim1 icon="fa-solid fa-store text-xl text-white" value={hide ? 42 : "****"} title="Bills Payable"/>
                        </div>
                        <div className="col-12 col-lg-6">
                            <Cardmunim1 icon="fa-solid fa-store text-xl text-white" value={hide ? 42 : "****"} title="Expected Payable"/>
                        </div> */}
                        {
                            data.revenueInflowExpected.map((val,i)=>{
                                return <div className="col-12 col-lg-6">
                                    <Cardmunim1 key={i} color={val.color} icon={val.icon} value={hide ? val.value : "****"} title={val.title} />
                                </div>
                            })
                        }
                    </div>
                </div>
            </div>


        </div>
    )
}

export default Dashboard;






















{ /* <div className="mt-3">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 text-center">
                <Card className="m-3 p-3" title="Total Sales" value="4000" percent="42" bgColor="#1c2e4a" chartColor="white" />
                <Card className="m-3 p-3" title="Total Comment" value="2500" percent="15" bgColor="#e74c3c" chartColor="white" />
                <Card className="m-3 p-3" title="Total Status" value="2500" percent="95" bgColor="#27ae60" chartColor="white" />
                <Card className="m-3 p-3" title="Total Status" value="2500" percent="95" bgColor="#27ae60" chartColor="white" />
            </div>
            <div className="mt-4">
                <LineCard />
            </div>
        </div> */ }