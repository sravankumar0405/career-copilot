import { Outlet } from "react-router-dom";

import Navbar from "../Navbar/Navbar";
import Sidebar from "../Sidebar/Sidebar";


function Layout() {
  return (
    <div className="h-screen flex flex-col bg-slate-100 overflow-hidden">

      {/* Navbar */}
      <Navbar />

      {/* Main Layout */}
      <div className="flex md:flex-1 min-h-0">

        {/* Sidebar */}
        <Sidebar />

        {/* Page Content */}
        <main className="flex-1 min-w-0 overflow-y-auto p-6">

          <Outlet />

        </main>

      </div>

    </div>
  );
}

export default Layout;