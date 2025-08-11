
import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Component/HeaderComponent';
import Navbar from './Component/Navbar';
import LeftNavbar from './Component/LeftSideNavbar';
import Profile from './Component/Profiletemp'
import BankingTemp from './Component/BankingTemp';
import BetHistroy from './Component/BetHistroy'; 
import ActivityLog from './Component/ActivityLog';
import PasswordHistory from './Component/PasswordHistory';
import ReferandEarn from './Component/Refer&Earn';
import AccountStatement from './Component/AccountStatement';
import RollingCommission from './Component/RollingCommission';
import ProfitAndLoss from './Component/ProfitAndLoss';


function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Navbar />
        <div className="main-layout">
          <LeftNavbar />
          <Routes>
            <Route path="/Profile" element={<Profile />} />
            <Route path="/BankingTemp" element={<BankingTemp />} />
            <Route path="/BetHistory" element={<BetHistroy />} />
            <Route path="/ActivityLog" element={<ActivityLog />} />
            <Route path="/PasswordHistory" element={<PasswordHistory />} />
            <Route path="/ReferandEarn" element={<ReferandEarn />} />
            <Route path="/AccountStatement" element={<AccountStatement />} />
            <Route path="/RollingCommission" element={<RollingCommission />} />
            <Route path="/ProfitAndLoss" element={<ProfitAndLoss />} />
          </Routes>
          
        </div>
      </div>

    </Router>
  );
}

export default App;
