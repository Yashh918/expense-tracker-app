import { useAuth } from "@/context/AuthContext";
import { Slot, Redirect } from "expo-router";

const ProtectedLayout = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if( isLoading ){
    return null;
  }

  if (!isAuthenticated  ) {
    return <Redirect href="/login" />;
  }

  return <Slot />;
};

export default ProtectedLayout