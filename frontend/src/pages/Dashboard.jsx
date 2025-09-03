import Navbar from "../components/Navbar";

const Dashboard = () => {
  return (
    <div>
      <Navbar />
      <div className="container">
        <h2>Welcome to Smart Curriculum & Attendance App</h2>
        <p style={{textAlign:"center", marginTop:"10px"}}>Use the navigation above to view Curriculum or Attendance.</p>
      </div>
    </div>
  );
};

export default Dashboard;