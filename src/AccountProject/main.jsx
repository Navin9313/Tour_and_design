import React from "react";
import { useMediaQuery } from 'react-responsive';

const Main = () => {

    const query = useMediaQuery({minWidth:992})

    return(
        <div>
            <div className="card shadow-lg mt-3 p-3 main-card">
                <div className="row">
                    <div className="col">
                        <h4>Create Contra Entry</h4>
                    </div>
                </div>
                <div className="row">
                    <div className="col-sm-6 col-lg-3">
                        <label>Countra No : </label>
                        <input className="form-control"></input>
                    </div>
                    <div className="col-sm-6 col-lg-3">
                        <label>Countra Entry Date : </label>
                        <input type="date" className="form-control"></input>
                    </div>
                    <div className="col-sm-6 col-lg-3">
                        <label>Mode</label>
                        <input className="form-control"></input>
                    </div>
                    <div className="col-sm-6 col-lg-3">
                        <label>Reference No : </label>
                        <input className="form-control"></input>
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col">
                        <div className={query ? "" : "table-responsive"}>
                            <table className="table">
                                <thead className="text-center">
                                    <tr>
                                        <th>Account</th>
                                        <th>Description</th>
                                        <th>Debit</th>
                                        <th>Credit</th>
                                        <th>fghfgh</th>
                                        <th>fghfgh</th>
                                        <th>fghfgh</th>
                                    </tr>
                                </thead>
                                <tbody className="text-center">
                                    <tr>
                                        <td>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptates explicabo placeat ea asperiores. Praesentium odit illum asperiores quod nemo. Officia officiis ab in necessitatibus velit molestiae libero quasi aspernatur suscipit?</td>
                                        <td>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet, veniam voluptates labore asperiores recusandae sequi voluptatibus magni doloremque ullam tenetur odit nemo, necessitatibus explicabo numquam commodi tempore atque velit! Atque.</td>
                                        <td>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error ipsum consequatur illo cupiditate. Libero laudantium maxime vel quibusdam distinctio optio! Blanditiis fuga obcaecati est dignissimos tempore hic, repudiandae optio id!</td>
                                        <td>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos fuga ad tenetur aspernatur suscipit reprehenderit accusamus tempora quod aperiam iste. Placeat quaerat omnis vero cupiditate? Qui maxime numquam doloremque asperiores.</td>
                                        <td>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos fuga ad tenetur aspernatur suscipit reprehenderit accusamus tempora quod aperiam iste. Placeat quaerat omnis vero cupiditate? Qui maxime numquam doloremque asperiores.</td>
                                        <td>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos fuga ad tenetur aspernatur suscipit reprehenderit accusamus tempora quod aperiam iste. Placeat quaerat omnis vero cupiditate? Qui maxime numquam doloremque asperiores.</td>
                                        <td>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos fuga ad tenetur aspernatur suscipit reprehenderit accusamus tempora quod aperiam iste. Placeat quaerat omnis vero cupiditate? Qui maxime numquam doloremque asperiores.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
    )
}

export default Main;