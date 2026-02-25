import React from "react";
import '../App.css';
import MiniLineChart from './MiniLineChart';

const Card = ({ title, value, percent, bgColor, chartColor }) => {
    return(
        <div style={{backgroundColor:bgColor}} className="card dashboard-card h-110 rounded-lg p-4 relative overflow-hidden shadow-lg">
            <div className="card-body">
                <div className="flex justify-between font-bold text-lg">
                    <h3>{value}</h3>
                    <h2>{percent}%</h2>
                </div>
                <div className="text-sm mt-1">{title}</div>
                <div className="absolute bottom-0 left-0 w-full h-16">
                    <MiniLineChart color={chartColor}/>
                </div>
            </div>
        </div>
    )
}

export default Card;