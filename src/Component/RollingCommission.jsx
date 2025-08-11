import React from "react";
import "../Style/RollingCommission.css";

const RollingCommission = () => {
     const today = new Date().toISOString().split("T")[0];
  return (
    <div className="rolling-commission123">
      <div className="rolling-commission-content">
        <div className="abhi">
          <select className="data-source-select">
            <option>Data Source</option>
            <option>Live Data</option>
            <option>Old Data</option>
            <option>Backup Data</option>
          </select>

          <select className="data-source-select">
            <option>Cricket</option>
            <option>Casino</option>
            <option>Tennis</option>
            <option>Soccer</option>
            <option>Basketball</option>
            <option>Horse Racing</option>
            <option>Lottery</option>
          </select>
          <input className="date-input" type="date" defaultValue={today} />
        </div>

        <div className="date-inputs">
          <input type="date" defaultValue={today} />
          <button id="get-history-button">Get Statement</button>
        </div>
      </div>

      <div className="titleaccount">Account Statement</div>
      <div className="table-content">
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Total Stack</th>
              <th>Total Commission</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="3" className="no-data">
                No Data !
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RollingCommission;
