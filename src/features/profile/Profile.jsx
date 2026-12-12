import { useEffect, useState } from "react";
import "./profile.css";
import { useNavigate, useOutletContext } from "react-router-dom";
import { Images, LogOut, Orbit, Rocket } from "lucide-react";
import { SectionHeading } from "../../shared/components/SectionHeading.jsx";
import { getUser, signOut, updateUserName } from "../../shared/utils/data.js";

export function Profile() {
  const { saved } = useOutletContext();
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getUser()
      .then((currentUser) => {
        setUser(currentUser);
        setName(currentUser?.name || "");
      })
      .catch((error) => setMessage(error.message));
  }, []);

  async function saveName(event) {
    event.preventDefault();

    try {
      const updateUser = await updateUserName(name.trim());
      setUser(updateUser);
      setMessage("Perfil actualizado");
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function logout() {
    await signOut();
    navigate("/iniciar-sesion");
  }

  return (
    <>
      <SectionHeading
        eyebrow="TU ESPACIO PERSONAL"
        title="Mi perfil"
        description="Gestiona tu información y descubre cuanto has explorado"
      />

      <div className="profile-grid">
        <section className="profile-panel profile-identity">
          <div className="profile-avatar">
            <Orbit size={28} />
          </div>
          <span className="eyebrow">EXPLORADOR/A</span>
          <h2>{user?.name || "Bienvenido"}</h2>
          <p>{user?.email || "Todavía no has iniciado sesión"}</p>

          {user && (
            <form onSubmit={saveName} className="profile-form">
              <label>
                Nombre visible
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Tu nombre"
                />
              </label>
              <button className="primary-button">Guardar cambios</button>
            </form>
          )}
          {message && <p className="form-message">{message}</p>}
        </section>

        <section className="profile-panel">
          <span className="eyebrow">TU ACTIVIDAD</span>
          <h2>Estadísticas de exploración</h2>
          <ProfileStat
            icon={Orbit}
            label="Misiones que sigues"
            value={saved.followedMissions.length}
          />
          <ProfileStat
            icon={Rocket}
            label="Lanzamientos seguidos"
            value={saved.followedLaunches.length}
          />
          <ProfileStat
            icon={Images}
            label="Imágenes y elementos guardados"
            value={saved.favorites.length}
          />
        </section>
      </div>

      <div className="account-row">
        <div>
          <h3>Cuenta Stellaryx</h3>
          <p>Tu cuenta está conectada a Supabase Auth.</p>
        </div>
        <button className="secondary-button" onClick={logout}>
          <LogOut size={16} /> Cerrar sesión
        </button>
      </div>
    </>
  );
}

function ProfileStat({ icon: Icon, label, value }) {
  return (
    <div className="profile-stat">
      <Icon />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
