import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import {schemaLogin} from '../schemas/shemasLogin'
import { zodResolver } from '@hookform/resolvers/zod';

export function LoginPages() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schemaLogin) });

  async function submit() {
    setMessage("");

    try {
      //await signInUser(values);
      navigate("/", { replace: true });
    } catch (error) {
      setMessage(
        error.message || "No se pudo iniciar sesión. Revisa tus datos",
      );
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit(submit)}>
        <span>ACCESO A STELLARYX</span>
        <h2>Iniciar sesión</h2>
        <p>Entra a tu cuenta para ver tus favoritos y seguimientos.</p>

        <label>
          Correo electrónico
          <input
            {...register("email")}
            type="email"
            placeholder="tu@correo.com"
            autoComplete="email"
          />
          {errors.email && <small>{errors.email.message}</small>}
        </label>

        <label>
          Contraseña
          <input
            {...register("password")}
            type="password"
            placeholder="Tu contraseña"
            autoComplete="current-password"
          />
          {errors.password && <small>{errors.password.message}</small>}
        </label>

        {message && <p>{message}</p>}

        <button>{isSubmitting ? "Entrando..." : "Iniciar sesión"}</button>
        <Link to="/registrar">¿Aún no tienes cuenta? Regístrate</Link>
      </form>
    </div>
  );
}

export default LoginPages;
