import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PasswordInput from '../components/PasswordInput';
import Logo from '../components/Logo';
import mascota from '../assets/mascota.webp';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-ink lg:grid lg:grid-cols-[minmax(26rem,2fr)_3fr]">
      <div className="flex min-h-screen flex-col justify-center border-l-8 border-brand px-6 py-10 sm:px-12">
        <div className="mx-auto w-full max-w-sm">
          <Logo width={240} className="-ml-1" />
          <h1 className="mt-8 font-title text-5xl font-bold leading-none text-white">Sistema de agregados</h1>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-xl bg-card p-6">
            <div>
              <label className="label" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                className="input"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoFocus
              />
            </div>
            <div>
              <label className="label" htmlFor="password">Contraseña</label>
              <PasswordInput
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && <p role="alert" className="text-sm font-bold text-red-400">{error}</p>}
            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? 'Ingresando...' : 'Ingresar'}
            </button>
          </form>

          <p className="mt-6 text-xs text-white/70">inCollege © {new Date().getFullYear()}</p>
        </div>
      </div>

      <div className="impact relative hidden overflow-hidden lg:block">
        <p className="absolute left-10 top-12 font-title text-5xl font-bold leading-tight text-white xl:text-6xl">
          La identidad de<br />una promoción.
        </p>
        <img src={mascota} alt="Mascota de inCollege" className="absolute bottom-0 right-[6%] max-h-[74vh] w-auto max-w-[80%] object-contain object-bottom" />
      </div>
    </div>
  );
}
