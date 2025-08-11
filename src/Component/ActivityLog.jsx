import React from "react";
import "../Style/ActivityLog.css";

const ActivityLog = () => {
  return (
    <div className="container">
      <div className="table">
        <h3 className="activity-log-title">Activity Log</h3>
   
        <table>
          <thead>
            <tr>
              <th>Login Date & Time</th>
              <th>Login Status</th>
              <th>IP Address</th>
              <th>ISP</th>
              <th>City/State/Country</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>06-08-2025 17:18:49</td>
              <td class="login-success">Login Successful</td>
              <td>106.222.218.64</td>
              <td>Bharti Airtel Limited</td>
              <td>Bhopal/Madhya Pradesh/India</td>
            </tr>
            <tr>
              <td>06-08-2025 17:17:41</td>
              <td class="login-success">Login Successful</td>
              <td>106.221.182.52</td>
              <td>Bharti Airtel Limited</td>
              <td>Hyderabad/Telangana/India</td>
            </tr>
            <tr>
              <td>06-08-2025 17:17:34</td>
              <td class="login-success">Login Successful</td>
              <td>0</td>
              <td>0</td>
              <td>0/0/0</td>
            </tr>
            <tr>
              <td>06-08-2025 17:11:20</td>
              <td class="login-success">Login Successful</td>
              <td>47.31.134.109</td>
              <td>Reliance Jio Infocomm Limited</td>
              <td>New Delhi/National Capital Territory of Delhi/India</td>
            </tr>
            <tr>
              <td>06-08-2025 17:10:45</td>
              <td class="login-success">Login Successful</td>
              <td>223.233.78.118</td>
              <td>Bharti Airtel Limited</td>
              <td>Ghaziabad/Uttar Pradesh/India</td>
            </tr>
            <tr>
              <td>06-08-2025 17:10:43</td>
              <td class="login-success">Login Successful</td>
              <td>223.233.78.118</td>
              <td>Bharti Airtel Limited</td>
              <td>Ghaziabad/Uttar Pradesh/India</td>
            </tr>
            <tr>
              <td>06-08-2025 17:10:36</td>
              <td class="login-success">Login Successful</td>
              <td>223.233.78.118</td>
              <td>Bharti Airtel Limited</td>
              <td>Ghaziabad/Uttar Pradesh/India</td>
            </tr>
              <tr>
              <td>06-08-2025 17:11:20</td>
              <td class="login-success">Login Successful</td>
              <td>47.31.134.109</td>
              <td>Reliance Jio Infocomm Limited</td>
              <td>New Delhi/National Capital Territory of Delhi/India</td>
            </tr>
            <tr>
              <td>06-08-2025 17:10:45</td>
              <td class="login-success">Login Successful</td>
              <td>223.233.78.118</td>
              <td>Bharti Airtel Limited</td>
              <td>Ghaziabad/Uttar Pradesh/India</td>
            </tr>
            <tr>
              <td>06-08-2025 17:10:43</td>
              <td class="login-success">Login Successful</td>
              <td>223.233.78.118</td>
              <td>Bharti Airtel Limited</td>
              <td>Ghaziabad/Uttar Pradesh/India</td>
            </tr>
            <tr>
              <td>06-08-2025 17:10:36</td>
              <td class="login-success">Login Successful</td>
              <td>223.233.78.118</td>
              <td>Bharti Airtel Limited</td>
              <td>Ghaziabad/Uttar Pradesh/India</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityLog;
