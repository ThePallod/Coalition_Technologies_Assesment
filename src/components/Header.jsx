export default function Header() {
    return (
      <div className="header">
        <div className="header-left">
          <h2 className="logo">Tech.Care</h2>
  
          <nav className="nav">
            <span>Overview</span>
            <span className="active">Patients</span>
            <span>Schedule</span>
            <span>Message</span>
            <span>Transactions</span>
          </nav>
        </div>
  
        <div className="header-right">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="doctor"
            className="doctor-img"
          />
  
          <div>
            <p className="doctor-name">Dr. Jose Simmons</p>
            <span className="doctor-role">General Practitioner</span>
          </div>
  
          <div className="icons">
            <span>⚙️</span>
            <span>⋮</span>
          </div>
        </div>
      </div>
    );
  }
  