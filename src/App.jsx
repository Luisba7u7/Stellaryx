import { LoginPages } from "./features/auth/pages/LoginPages";
import { RegisterPages } from "./features/auth/pages/RegisterPages";
import "./App.css";
import { Route, Routes } from "react-router-dom";

export default function App() {
  return (
    <Routes>
      <Route>
        <Route path="/registrar" element={<RegisterPages />} />
        <Route path="/iniciar-sesion" element={<LoginPages />} />
      </Route>
    </Routes>
  );
}
