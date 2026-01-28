import { useState } from "react";
import { loginRequest } from "../api/auth.api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError("");
    try {
      const token = await loginRequest(username, password);
      login(token);
    } catch {
      setError("Credenciales incorrectas");
    }
  };
  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4" style={{ width: 350 }}>
        <h3 className="text-center mb-3">Iniciar sesión</h3>
        {error && <div className="alert alert-danger mt-3">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Contraseña"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="btn btn-primary" type="submit">Ingresar</button>
        </form>
      </div>
    </div>
  );
}
