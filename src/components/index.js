// src/routes/index.jsx
import SignIn from "@/pages/SignIn";
import SignUp from "@/pages/SignUp";
import Dashboard from "@/pages/Dashboard";
import AdminDashboard from "@/pages/AdminDashboard";
import UserDashboard from "@/pages/UserDashboard";
import ManagerDashboard from "@/pages/ManagerDashboard";
import NoPageFound from "@/pages/NoPageFound";
import SupplierDashboard from "@/pages/SupplierDashboard";

// Page components
const WEB_PAGES = {
  NOPAGE: NoPageFound,
  SIGN_IN: SignIn,
  REGISTER: SignUp,
  DASHBOARD: Dashboard,
  ADMIN_DASHBOARD: AdminDashboard,
  USER_DASHBOARD: UserDashboard,
  MANAGER_DASHBOARD: ManagerDashboard,
  SUPPLIER_DASHBOARD: SupplierDashboard,
};

export { WEB_PAGES };
