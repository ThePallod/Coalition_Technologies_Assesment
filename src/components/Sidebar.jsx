// components/Sidebar.jsx
export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">Tech.Care</h2>

      <nav>
        <span>Overview</span>
        <span className="active">Patients</span>
        <span>Schedule</span>
        <span>Message</span>
        <span>Transactions</span>
      </nav>
    </div>
  );
}
