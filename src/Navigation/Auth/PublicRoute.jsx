import React from "react";
import { LoaderPageWithoutBG } from "../../assets/genericComponents/Loader";
import { PATH } from "../../../config";

function PublicRoute({ children }) {
  const jwtToken = JSON.parse(localStorage.getItem("dummy_user"));
  
  if (jwtToken) {
    // Get user role from stored data
    const userRole = jwtToken.role?.toLowerCase();
    
    // Redirect based on role instead of always going to /dashboard
    switch (userRole) {
      case 'admin':
      case 'superadmin':
        window.location.href = PATH.ADMIN_DASHBOARD;
        break;
      case 'manager':
        window.location.href = PATH.MANAGER_DASHBOARD;
        break;
      case 'user':
        window.location.href = PATH.USER_DASHBOARD;
        break;
      default:
        window.location.href = PATH.DASHBOARD;
    }
    
    return <LoaderPageWithoutBG />;
  } else {
    return (
      <>
        {children}
      </>
    );
  }
}

export default PublicRoute;