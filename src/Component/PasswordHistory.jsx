import React from 'react'
import '../Style/PasswordHistory.css'; 

const PasswordHistory = () => {
  return (
    <div className='main-container'>
     
     <h3 className='titlehistory'>Password History</h3>

     <div className='show-filter'>
          <label >Show 
                    <select >
                        <option >10</option>
                        <option >20</option>
                        <option >50</option>
                    </select>
                    entities
                </label>
     </div>

     <div className='table'>
        <table>
            <thead>
                <tr>
                    <th>Date/Time</th>
                    <th>Remark</th>
                </tr>
            </thead>
            <tbody>
                <tr><td colSpan={2} className='no-data'>No Data!</td></tr>
            </tbody>

        </table>
     </div>

     <div className='pagination'>
                    <span>Showing 0 to 0 of 0 entries</span>
         <div className="sorting-buttons">
            
            <p>First</p>
            <p>Previous</p>
            <p>Next</p> 
            <p>Last</p>

          </div>
        
                </div>

    </div>
  )
}

export default PasswordHistory;