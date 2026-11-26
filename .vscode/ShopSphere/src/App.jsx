
import SystemBanner from "./SystemBanner";
import ShopNavbar from "./components/ShopNavbar";
import Sidebar from "./components/Sidebar";
import TaskCard from "./components/TaskCard";

function App() {
  return (
    <div className="app-container">

      {/* Navbar */}
      <ShopNavbar />

      {/* System Banner */}
      <SystemBanner />

      {/* Dashboard Layout */}
      <div className="dashboard-layout">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="dashboard-content">

          <h1>Welcome to ShopSphere</h1>

          <p>
            Smart Online Shopping & Order Management System
          </p>

          {/* Task Cards */}
          <div className="dashboard-overview">

            <TaskCard
              title="Manage Products"
              description="Add and update shopping products"
              status="Active"
              icon="🛍️"
            />

            <TaskCard
              title="Manage Orders"
              description="Track and process customer orders"
              status="Pending"
              icon="📦"
            />

            <TaskCard
              title="Manage Customers"
              description="View customer information"
              status="Active"
              icon="👥"
            />

          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
