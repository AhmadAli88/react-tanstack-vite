import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authApi } from "@/api/authApi";
import useAuthStore from "@/store/authStore";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { PATH } from "../../config";

export const useLogin = () => {
  const navigate = useNavigate();
  const updateUser = useAuthStore((state) => state.updateUser);

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      console.log("Login successful:", data);
      updateUser(data);
      toast.success("Login successful!");

      // Redirect based on role
      const userRole =
        data.data.user.role || data.data.admin.role?.toLowerCase();
      console.log("ttt", userRole);
      setTimeout(() => {
        switch (userRole) {
          // case 'admin':
          case "superadmin":
            navigate(PATH.ADMIN_DASHBOARD);
            break;
          case "user":
            navigate(PATH.USER_DASHBOARD);
            break;
          case "manager":
            navigate(PATH.MANAGER_DASHBOARD);
            break;
          case "supplier":
            navigate(PATH.SUPPLIER_DASHBOARD);
            break;
          default:
            navigate(PATH.DASHBOARD);
        }
      }, 500);
    },
    onError: (error) => {
      console.error("Login error:", error);
      toast.error(
        error?.response?.data?.message || "Login failed. Please try again."
      );
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  const clearUser = useAuthStore((state) => state.clearUser);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      clearUser();
      queryClient.clear();
      toast.success("Logged out successfully");
      navigate(PATH.SIGN_IN);
    },
    onError: (error) => {
      // Even if logout API fails, clear local state
      clearUser();
      queryClient.clear();
      navigate(PATH.SIGN_IN);
    },
  });
};

export const useProfile = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: ["profile"],
    queryFn: authApi.getProfile,
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: (failureCount, error) => {
      if (error?.response?.status === 401) {
        return false;
      }
      return failureCount < 3;
    },
  });
};
