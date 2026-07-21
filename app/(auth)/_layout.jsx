import { useAuth } from "@/context/AuthContext";
import { Slot, Redirect } from "expo-router";

const AuthLayout = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if( isLoading ){
    return null;
  }

  if(isAuthenticated) {
    return <Redirect href='/'/>
  }

  return <Slot />;
};

export default AuthLayout