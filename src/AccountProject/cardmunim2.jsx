import React from "react";

const Cardmunim2 = ({value}) => {
    return(
        <div className="card mt-3 cardinner" style={{backgroundColor:"blue",color:"white"}}>
            <div className="card-body">
                <div className="card2">
                    <div>
                        <h5>$ {value}</h5>
                        <p>Total Receivable Amount</p>
                    </div>
                    <div>
                        <h5 className="iconbg"><i class="fa-solid fa-arrow-trend-up"></i>100%</h5>
                        <h5>vs Last month</h5>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cardmunim2;