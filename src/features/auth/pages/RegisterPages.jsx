import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthPanel } from "../../../shared/components/AuthPanel.jsx";
import { registerUser } from "../../../shared/utils/data.js";
import { schemaRegister } from "../schemas/schemasRegister";
import "./LoginPages.css";

export function RegisterPages() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schemaRegister) });

  async function submit(values) {
    setMessage("");
    setBusy(true);

    try {
      const result = await registerUser(values);

      if (!result.session) {
        reset();
        setMessage(
          "Cuenta creada. Revisa tu correo para confirmar la dirección y después inicia sesión.",
        );
        return;
      }
      navigate("/perfil", { replace: true });
    } catch (error) {
      setMessage(error.message || "No se pudo completar la solicitud.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <AuthPanel eyebrow="HAY TODO UN UNIVERSO">
        <h1>
          Tu próxima gran historia empieza <span>mirando hacia arriba.</span>
        </h1>
        <p>Guarda tus descubrimientos favoritos y sigue explorando.</p>
      </AuthPanel>

      <div className="auth-form-wrap">
        <form className="auth-form" onSubmit={handleSubmit(submit)}>
          <span className="eyebrow">ÚNETE A STELLARYX</span>
          <h2>Crea tu cuenta</h2>
          <p>Guarda misiones, imágenes y lanzamientos favoritos.</p>

          <label>
            Nombre
            <input
              {...register("name")}
              placeholder="¿Cómo te llamas?"
              autoComplete="name"
            />
            {errors.name && (
              <small className="field-error">{errors.name.message}</small>
            )}
          </label>

          <label>
            Correo electrónico
            <input
              {...register("email")}
              type="email"
              placeholder="tu@correo.com"
              autoComplete="email"
            />
            {errors.email && (
              <small className="field-error">{errors.email.message}</small>
            )}
          </label>

          <label>
            Contraseña
            <input
              {...register("password")}
              type="password"
              placeholder="Mínimo 8 caracteres"
              autoComplete="new-password"
            />
            {errors.password && (
              <small className="field-error">{errors.password.message}</small>
            )}
          </label>

          {message && <p className="form-message">{message}</p>}

          <button disabled={busy} className="primary-button auth-submit">
            {busy ? "Creando cuenta…" : "Crear cuenta"} <span>→</span>
          </button>
          <Link className="auth-mode-toggle" to="/iniciar-sesion">
            ¿Ya tienes cuenta? Inicia sesión
          </Link>
          <p className="auth-note">
            Supabase Auth gestiona la contraseña; no se guarda en el perfil.
          </p>
        </form>
      </div>
    </main>
  );
}
