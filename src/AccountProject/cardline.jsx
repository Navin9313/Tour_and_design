
import React from "react";

import { Area, AreaChart, ResponsiveContainer, XAxis ,Tooltip } from "recharts";

const LineCard = () => {

    const data = [
        {
            name:"mon",facebook:40,twitter:30,youtube:20
        },
        {
            name:"thu",facebook:30,twitter:20,youtube:40
        },
        {
            name:"mon",facebook:10,twitter:35,youtube:56
        },
        {
            name:"mon",facebook:25,twitter:32,youtube:20
        },
        {
            name:"mon",facebook:45,twitter:55,youtube:60
        },  
        {
            name:"mon",facebook:19,twitter:27,youtube:15
        }
    ]


    return(
        <div className="card dashboard-card">
            <div className="card-body">
                <div className="flex justify-between">
                    <div>
                        <h3>Market Share</h3>
                        <p>Department wise monthly sales report</p>
                    </div>
                    <div className="flex">
                        <i class="fa-solid fa-arrow-down mr-3 text-lg mt-1 text-red-900"></i>
                        <h3>27,897.09</h3>
                    </div>
                </div>
                <div className="w-full h-40 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <XAxis dataKey="name" hide></XAxis>
                            <Tooltip/>
                            <Area type="monotone" dataKey="facebook" stroke="#f472b6" fill="#fbcfe8" strokeWidth={2}></Area>
                            <Area type="monotone" dataKey="twitter" stroke="#64748b" fill="#cbd5e1" strokeWidth={2}></Area>
                            <Area type="monotone" dataKey="youtube" stroke="#f87171" fill="#fecaca" strokeWidth={2}></Area>
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    )
}

export default LineCard;