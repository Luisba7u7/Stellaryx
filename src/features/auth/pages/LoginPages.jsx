import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { schemaLogin } from '../schemas/schemasLogin'
import { zodResolver } from '@hookform/resolvers/zod';
import './LoginPages.css';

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
    <main className="auth-page">
    <div className="auth-form-wrap">
      <form className="auth-form" onSubmit={handleSubmit(submit)}>
        <span className="eyebrow">ACCESO A STELLARYX</span>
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
          {errors.email && <small className="field-error">{errors.email.message}</small>}
        </label>

        <label>
          Contraseña
          <input
            {...register("password")}
            type="password"
            placeholder="Tu contraseña"
            autoComplete="current-password"
          />
          {errors.password && <small className="field-error">{errors.password.message}</small>}
        </label>

        {message && <p className="inline-error">{message}</p>}

        <button disabled={isSubmitting} className="primary-button auth-submit">
            {isSubmitting ? "Entrando..." : "Iniciar sesión"}
        </button>
        <Link className="auth-mode-toggle" to="/registrar">
          ¿Aún no tienes cuenta? Regístrate
        </Link>
      </form>
    </div>
    </main>
  );
}

export default LoginPages;
