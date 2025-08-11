import React from 'react'


import '../Style/Profiletemp.css'

const Profile = () => {
  return (
    <div className="main-container">
      <h3 id='account-details'>Account Details</h3>
      <table className="account-table">
        <tbody>
          <tr>
            <td>Name</td>
            <td>exchange</td>
          </tr>
          <tr>
            <td>Commission</td>
            <td>0.2</td>
          </tr>
          <tr>
            <td>Rolling Commission</td>
            <td>👁️</td>
          </tr>
          <tr>
            <td>Exposure Limit</td>
            <td>5000000</td>
          </tr>
          <tr>
            <td>Password</td>
            <td>********   ✎ Edit
              
            </td>
          </tr>
          <tr>
            <td> </td>
            <td> </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Profile