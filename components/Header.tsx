import { AppHeader } from "./AppHeader";
import { AuthProvider } from "../context/AuthContext";

export function Header() {
  return (
    <AuthProvider>
      <AppHeader />
    </AuthProvider>
  );
}
