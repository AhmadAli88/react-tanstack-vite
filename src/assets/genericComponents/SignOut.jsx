import { useLogout } from '@/hooks/useAuth';

export function SignOut() {
  const logoutMutation = useLogout();

  const logout = async () => {
    const Swal = (await import('sweetalert2')).default;
    
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#E6A481",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Logout",
    }).then((result) => {
      if (result.isConfirmed) {
        logoutMutation.mutate();
      }
    });
  }

  return (
    <span
      onClick={() => {
        logout();
      }}
      className="cursor-pointer"
    >
      Log out
    </span>
  );
}