import { LoginPages } from "./features/auth/pages/LoginPages";
import { RegisterPages } from "./features/auth/pages/RegisterPages";
import { Home } from "./features/home/Home.jsx";
import { Missions } from "./features/missions/Missions.jsx"
import { Launches } from "./features/launches/Launches.jsx"
import { Profile } from "./features/profile/Profile.jsx";
import { Gallery } from "./features/gallery/Gallery.jsx";
import { Favorites } from "./features/favorites/Favorites.jsx";
import { NotFound } from "./features/notFound/NotFound.jsx";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import { GuestOnly, RequireAuth } from "./shared/components/AuthRoutes";
import { AppLayout } from "./shared/layouts/AppLayout.jsx";
export default function App() {
  return (
    <Routes>
      <Route element={<GuestOnly />}>
        <Route path="/registrar" element={<RegisterPages />} />
        <Route index path="/iniciar-sesion" element={<LoginPages />} />
      </Route>

      <Route element={<RequireAuth />}>
        <Route element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="misiones" element={<Missions/>}/>
          <Route path="Lanzamientos" element={<Launches/>}/>
          <Route path="galeria" element={<Gallery/>}/>
          <Route path="favoritos" element={<Favorites/>}/>
          <Route path="perfil" element={<Profile/>}/>
        </Route>
      </Route>

      <Route path="*" element={<NotFound/>}/>
    </Routes>
  );
}
