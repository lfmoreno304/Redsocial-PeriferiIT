import Login from "./pages/Login.tsx";
import Posts from "./pages/Posts.tsx";
import { useAuth } from "./context/AuthContext.tsx";

function App() {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? <Posts /> : <Login />;
}

export default App
