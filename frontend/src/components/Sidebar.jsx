import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import CambiarPasswordModal from './CambiarPasswordModal';
import Logo from './Logo';
import Icon from './Icon';

const NAV = [
  { to: '/', label: 'Inicio', icon: 'inicio', exact: true },
  { to: '/en-proceso', label: 'En Proceso', icon: 'proceso' },
  { to: '/terminados', label: 'Terminados', icon: 'caja' },
  { to: '/historial', label: 'Historial', icon: 'historial' },
];

const NAV_VENDEDOR = [
  { to: '/nuevo-pedido', label: 'Nuevo Pedido', icon: 'mas' },
];

const NAV_ADMIN = [
  { to: '/nuevo-pedido', label: 'Nuevo Pedido', icon: 'mas' },
  { to: '/usuarios', label: 'Usuarios', icon: 'usuarios' },
];

const NAV_ADMINISTRADOR = [
  { to: '/nuevo-pedido', label: 'Nuevo Pedido', icon: 'mas' },
];

const REPORTES_EMAIL = 'valeriaclementi3@gmail.com';

const ROL_LABEL = {
  ADMINISTRADOR: 'Administrador',
  VENDEDOR: 'Vendedor',
  PRODUCCION: 'Producción',
  GERENTE: 'Gerente',
};

export default function Sidebar({ open, onClose }) {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const [modalPassword, setModalPassword] = useState(false);

  const extraNav =
    usuario?.rol === 'GERENTE' ? NAV_ADMIN :
    usuario?.rol === 'ADMINISTRADOR' ? NAV_ADMINISTRADOR :
    usuario?.rol === 'VENDEDOR' ? NAV_VENDEDOR : [];

  const allNav = [...NAV, ...extraNav];
  if (usuario?.email === REPORTES_EMAIL) {
    allNav.push({ to: '/reportes', label: 'Reportes', icon: 'reportes' });
  }

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <>
    <aside
      className={`
        fixed lg:static inset-y-0 left-0 z-30
        w-64 bg-ink text-white border-r border-line no-print
        flex flex-col
        transform transition-transform duration-200 ease-in-out
        ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
      `}
    >
      {/* Logo */}
      <div className="relative px-4 pt-5 pb-4 border-b-4 border-brand">
        <Logo />
        <p className="font-title font-bold text-xl leading-none ml-2 mt-1">Sistema de agregados</p>
        <button
          className="absolute right-2 top-2 p-2 lg:hidden text-white"
          aria-label="Cerrar menú"
          onClick={onClose}
        ><Icon name="cerrar" className="w-5 h-5" /></button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <ul className="space-y-1">
          {allNav.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.exact}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-brand text-black font-bold'
                      : 'text-white hover:bg-white/15'
                  }`
                }
              >
                <Icon name={item.icon} className="w-5 h-5" />
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* User */}
      <div className="px-4 py-4 border-t border-white/20">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center text-sm font-bold text-black">
            {usuario?.nombre?.[0]?.toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{usuario?.nombre}</p>
            <p className="text-xs text-white/75">{ROL_LABEL[usuario?.rol]}</p>
          </div>
        </div>
        <button
          onClick={() => setModalPassword(true)}
          className="w-full flex items-center gap-2 text-sm text-white/85 hover:text-white hover:bg-white/15 transition-colors px-2 py-1.5 rounded"
        >
          <Icon name="candado" /> Cambiar contraseña
        </button>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 text-sm text-white/85 hover:text-white hover:bg-white/15 transition-colors px-2 py-1.5 rounded"
        >
          <Icon name="salir" /> Cerrar sesión
        </button>
      </div>
    </aside>
    <CambiarPasswordModal open={modalPassword} onClose={() => setModalPassword(false)} />
    </>
  );
}
