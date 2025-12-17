import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroImage from "./components/HeroImage";
import Auth from "./components/Auth";
import AdminDashboard from "./components/AdminDashboard";
import { initAdmin } from "./utils/storage";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    initAdmin(); // ✅ Ensure admin user exists
  }, []);

  return (
    <div>
      <Navbar user={user} onLogout={() => setUser(null)} />
      
      {!user ? (
        // ✅ Register/Login compulsory before website
        <Auth onLogin={setUser} />
      ) : (
        <div className="p-6">
          <HeroImage />
          {/* <h2 className="text-xl mt-4">Welcome, <strong>{user.username}</strong></h2>
           */}
          {/* ✅ Sirf admin ko Dashboard dikhai dega */}
          {user.isAdmin && <AdminDashboard />}
        </div>
      )}
    </div>
  );
}
