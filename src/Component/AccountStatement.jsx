import React from 'react'
import '../Style/AccountStatement.css'

const AccountStatement = () => {
         const today = new Date().toISOString().split("T")[0];

  return (
    <div className='main-containerAS'>

        <div className='widgetcontent'>
             <select  id="data-source-select">
                <option >Data Source</option>
                <option >Live Data</option>
                <option >Old Data</option>
                <option>Backup Data</option>
            </select>

             <input className='date-input' type="date" defaultValue={today}/>
            <input className='date-input' type="date" defaultValue={today}/>
            <button className='get-history-button'>Get Statement</button>

        </div>
                        <div className="titleaccount">Account Statement</div>

                        <div className='table-content'>
                             <label >Show 
                    <select  id='show-select'>
                        <option >10</option>
                        <option >20</option>
                        <option >50</option>
                    </select>
                    entities
                </label>

                 <table>
                    <thead>
                        <tr>
                                  
              <th>Date/Time</th>
              <th>Deposit</th>
              <th>WithDraw</th>
              <th>Balance</th>
              <th>Remark</th>
              <th>From/To</th>
            </tr>
              </thead>
            <tbody>
                <tr>
                <td colSpan="6" className='no-data'>No Data !</td>
                </tr>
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

export default AccountStatement