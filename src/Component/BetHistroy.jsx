import React from 'react'
import '../Style/BetHistroy.css'; // Assuming you have a CSS file for styling

const BetHistroy = () => {
       const today = new Date().toISOString().split("T")[0];

  return (
    <div className='bet-history'>
      <div className='filter-container'>
        <div className='filter-section'>
            <select >
                <option >Data Source</option>
                <option >Live Data</option>
                <option >Historical Data</option>
            </select>

            <select>
               <option > Cricket</option>
               <option > Casino</option>
                <option > Football</option>
                </select>

            <select >
                <option >Settle</option>
                <option >Settled</option>
                <option >Unsettled</option>
                <option >Void</option>
            </select>
            </div>

            <div className='date-range'>

            <input type="date" defaultValue={today}/>
            <input type="date" defaultValue={today}/>
            <button className='get-history-button'>Get History</button>

        </div>
        </div>

        <div className='get-history-table'>
            <h3 id='get-history'>Get History</h3>

            <div className='table-control'>
                <label >Show 
                    <select >
                        <option >10</option>
                        <option >20</option>
                        <option >50</option>
                    </select>
                    entities
                </label>

                <table>
                    <thead>
                        <tr>
                                  
              <th>Sport Name</th>
              <th>Event Name</th>
              <th>Market name</th>
              <th>Selection</th>
              <th>Type</th>
              <th>Odds Result</th>
            </tr>
              </thead>
            <tbody>
                <tr>
                <td colSpan="6" className='no-data'>No Data Found !</td>
                </tr>
            </tbody>
                        
                   
                </table>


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

       
    </div>
  )
}

export default BetHistroy