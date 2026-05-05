import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await signOut(auth);
    navigate("/login");
  }

  return (
    <div>
      <h1>Perfil</h1>

      <p>
        <strong>Correo:</strong> {currentUser.email}
      </p>

      <p>
        <strong>UID:</strong> {currentUser.uid}
      </p>

      <button onClick={handleLogout}>Cerrar sesión</button>
    </div>
  );
}
