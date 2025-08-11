import React from 'react'
import '../Style/ProfitAndLoss.css'

const ProfitAndLoss = () => {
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
            <button className='get-history-button'>Get P&L</button>

        </div>
        <div className='profit-loss-container'>
                        <div className="titlepl">Profit/Loss</div>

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
                                  
              <th>Sports Name</th>
              <th>Profit/Loss</th>
              <th>Commission</th>
              <th>Total P/L</th>
             
            </tr>
              </thead>
            <tbody>
                <tr>
                <td colSpan="4" className='no-data'>No Data !</td>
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


                        

    </div>
  )
}

export default ProfitAndLoss;