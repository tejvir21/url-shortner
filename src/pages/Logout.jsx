import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader } from "@/components/Loader";
import { logoutUser } from "@/lib/api";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        await logoutUser();
      } catch {
        // Server may be unreachable; clear local session anyway.
      }
      localStorage.removeItem("user");
      toast.success("Signed out successfully");
      navigate("/login", { replace: true });
    })();
  }, [navigate]);

  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Loader label="Signing you out" />
    </div>
  );
}
