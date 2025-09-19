import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layouts from "./components/Layouts";
import Employee from "./components/cab/Employee";
import RM_PM_Approval from "./components/cab/RM_PM_Approval";
import CabCoordinator from "./components/cab/cab_coordinator";
import Report from "./components/cab/Report";
import OutingEmployee from "./components/outing/Employee";
import GA_Approval from "./components/outing/GA_Approval";
import Reportee from "./components/outing/Reportee";
import AirportEmployee from "./components/airport/Employee";
import AirportReportee from "./components/airport/Reportee";
import AirportGA_Approval from "./components/airport/GA_approval";

// Check these two imports specifically
import AirportCabCoordinatorDrop from "./components/airport/cab_coordinator_drop";
import AirportCabCoordinatorPickup from "./components/airport/cab_coordinator_pickup";

function App() {
  return (
    <Router>
      <Routes>
        {/* Employee page */}
        <Route
          element={<Layouts title="Transport Request" subtitle="Employee Request" currentState="employee" />}
        >
          <Route index element={<Employee />} />
        </Route>

        {/* RM/PM Approval page */}
        <Route
          element={<Layouts title="Transport Request" subtitle="RM/PM Approval" showBackButton={true} currentState="rm" />}
        >
          <Route path="rm-pm-approval" element={<RM_PM_Approval />} />
        </Route>

        {/* Cab Coordinator page */}
        <Route
          element={<Layouts title="Transport Request" subtitle="Cab Coordinator" showBackButton={true} currentState="cab" />}
        >
          <Route path="cab_coordinator" element={<CabCoordinator />} />
        </Route>

        {/* Report page */}
        <Route
          element={<Layouts title="Transport Request" subtitle="Report" showBackButton={true} currentState="reportee" />}
        >
          <Route path="report" element={<Report />} />
        </Route>

        {/* Outing Employee page */}
        <Route
          element={<Layouts title="Transport Request" subtitle="Employee Outing" currentState="employee-outing" />}
        >
          <Route path="outing-employee" element={<OutingEmployee />} />
        </Route>

        {/* GA Approval page */}
        <Route
          element={<Layouts title="Transport Request" subtitle="GA Approval" currentState="ga-approval" />}
        >
          <Route path="ga-approval" element={<GA_Approval />} />
        </Route>

        {/* Outing Reportee page */}
        <Route
          element={<Layouts title="Transport Request" subtitle="Outing Reportee" currentState="outing-reportee" />}
        >
          <Route path="outing-reportee" element={<Reportee />} />
        </Route>

        {/* Airport Employee page */}
        <Route
          element={<Layouts title="Transport Request" subtitle="Airport Employee" currentState="airport-employee" />}
        >
          <Route path="airport-employee" element={<AirportEmployee />} />
        </Route>

        {/* Airport Reportee page */}
        <Route
          element={<Layouts title="Transport Request" subtitle="Airport Reportee" currentState="airport-reportee" />}
        >
          <Route path="airport-reportee" element={<AirportReportee />} />
        </Route>

        {/* Airport GA Approval page */}
        <Route
          element={<Layouts title="Transport Request" subtitle="Airport GA Approval" currentState="airport-ga-approval" />}
        >
          <Route path="airport-ga-approval" element={<AirportGA_Approval />} />
        </Route>

        {/* Airport Cab Coordinator Drop page */}
        <Route
          element={<Layouts title="Transport Request" subtitle="Airport Cab Coordinator Drop" currentState="airport-cab-drop" />}
        >
          <Route path="airport-cab-coordinator-drop" element={<AirportCabCoordinatorDrop />} />
        </Route>

        {/* Airport Cab Coordinator Pickup page */}
        <Route
          element={<Layouts title="Transport Request" subtitle="Airport Cab Coordinator Pickup" currentState="airport-cab-pickup" />}
        >
          <Route path="airport-cab-coordinator-pickup" element={<AirportCabCoordinatorPickup />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;