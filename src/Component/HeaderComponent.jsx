import React ,{useState}from 'react'
import '../Style/HeaderStyle.css'
import { Link } from 'react-router-dom';

 const Header = () => {

    const [showDropdown, setShowDropdown] = useState(false);

  const toggleDropdown = () => {
    setShowDropdown(prev => !prev);
  };


  return (
    <div className='header'>
         <img className='header-logo' src="/ambani247.png" alt="ambani247" />

          <div className="account-container" onClick={toggleDropdown}>
            <div className='account-info'> 🧑‍💼 Jane Smith</div>
        <span className="account-button">My Account </span>

        {showDropdown && (
          <ul className="dropdown-menu">

              <li className="dropdown-item"><Link to="/profile">My Profile</Link></li>
            <li className="dropdown-item"><Link to="/ReferandEarn">Refer & Earn</Link></li>
            <li className="dropdown-item"><Link to="/RollingCommission">Rolling Commission</Link></li>
            <li className="dropdown-item"><Link to="/BankingTemp">Banking</Link></li>
            <li className="dropdown-item"><Link to="/AccountStatement">Account Statement</Link></li>
            <li className="dropdown-item"><Link to="/BetHistory">Bets History</Link></li>
            <li className="dropdown-item"><Link to="/ProfitAndLoss">Profit & Loss</Link></li>
            <li className="dropdown-item"><Link to="/PasswordHistory">Password History</Link></li>
            <li className="dropdown-item"><Link to="/ActivityLog">Activity Log</Link></li>




          </ul>
        )}
      </div>


          


    </div>
  )
}

export default Header;
