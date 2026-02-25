import React from "react";

const Cardmunim3 = ({icon,title}) => {
    return(
        <div className="card mt-3 cardinner">
            <div className="card-body quick">
                <div className="icon-wrapper">
                    <i className={`${icon} text-xl bg`}></i>
                </div>
                <p className="text-center">{title}</p>
            </div>
        </div>
    )
}

export default Cardmunim3;