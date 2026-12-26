import useHashRoute from "./hooks/useHashRoute";
import EngineerLanding from "./components/EngineerLanding/EngineerLanding";
import AuthPage from "./components/Auth/AuthPage";

export default function App() {
  const route = useHashRoute();

  if (route === "login" || route === "signup") {
    return <AuthPage mode={route} />;
  }
  return <EngineerLanding onStart={() => (window.location.hash = "signup")} />;
}
