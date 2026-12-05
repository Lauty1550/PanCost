import { Navigate, useNavigate } from "react-router";
import { useState } from "react";
import { useAppcontext } from "../hooks/useAppContext";
import { authGuest } from "../services/auth.service";
import GoogleAuth from "./GoogleAuth";
import "../css/LogIn.css";

export default function LogIn() {
  const { usuario, setUsuario } = useAppcontext();
  const navigate = useNavigate();
  const [invitadoCargando, setInvitadoCargando] = useState(false);
  const [errorInvitado, setErrorInvitado] = useState<string | null>(null);

  async function ingresarComoInvitado() {
    setInvitadoCargando(true);
    setErrorInvitado(null);

    try {
      const user = await authGuest();
      setUsuario(user);
      navigate("/Recetas", { replace: true });
    } catch (error) {
      setErrorInvitado(
        error instanceof Error
          ? error.message
          : "No se pudo iniciar como invitado",
      );
    } finally {
      setInvitadoCargando(false);
    }
  }

  if (usuario) {
    return <Navigate to="/Recetas" replace />;
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <div className="login-brand" aria-hidden="true">
          <span>🥐</span>
        </div>

        <header className="login-header">
          <p className="login-eyebrow">Bienvenido a PanCost</p>
          <h1 id="login-title">Iniciá sesión</h1>
          <p className="login-description">
            Ingresá para organizar tus recetas e ingredientes.
          </p>
        </header>

        <div className="login-actions">
          {invitadoCargando ? (
            <div className="login-progress" role="status" aria-live="polite">
              <span className="session-check__spinner" aria-hidden="true" />
              <p>Ingresando como invitado...</p>
            </div>
          ) : (
            <>
              <div className="login-google-action">
                <GoogleAuth />
              </div>
              <button
                className="login-guest-action"
                type="button"
                onClick={ingresarComoInvitado}
              >
                Ingresar como invitado
              </button>
            </>
          )}
        </div>
        {errorInvitado && (
          <p className="login-error" role="alert">
            {errorInvitado}
          </p>
        )}
      </section>
    </main>
  );
}
