const PATHS = {
  inicio: <><path d="M3 11 12 3l9 8" /><path d="M5 9.5V21h14V9.5" /><path d="M10 21v-6h4v6" /></>,
  proceso: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  caja: <><path d="m3 7 9-4 9 4v10l-9 4-9-4Z" /><path d="m3 7 9 4 9-4M12 11v10" /></>,
  historial: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 2.5h6v3H9zM9 11h6M9 15h6" /></>,
  mas: <path d="M12 5v14M5 12h14" />,
  usuarios: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.6c2.1.8 3.5 2.8 3.5 5.4" /></>,
  reportes: <path d="M4 3v18h17M9 17v-5M13.5 17V8M18 17v-7" />,
  candado: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
  salir: <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />,
  remera: <path d="m8 3-6 4 2.5 4L7 9.500V21h10V9.500l2.5 1.500L22 7l-6-4a4 4 0 0 1-8 0Z" />,
  abrigo: <><path d="M8.5 4.5 5 6.5 2.5 18H6v3h12v-3h3.500L19 6.500l-3.5-2" /><path d="M8.5 4.500C8.5 2 15.5 2 15.5 4.500S13.5 9 12 9 8.5 7 8.5 4.500ZM6 18v-6M18 18v-6M9 17l1-3h4l1 3" /></>,
  imprimir: <path d="M7 8V3h10v5M7 17H4a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-3M7 14h10v7H7z" />,
  editar: <path d="M4 20h4L19.5 8.500a2.8 2.8 0 0 0-4-4L4 16ZM13.5 6.500l4 4" />,
  borrar: <path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6" />,
  ok: <path d="m5 12.5 4.5 4.500L19 7.5" />,
  cerrar: <path d="M6 6l12 12M18 6 6 18" />,
  lugar: <><path d="M12 21s7-6.2 7-11.500a7 7 0 0 0-14 0C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  envio: <><path d="M2 6h12v11H2zM14 10h4l4 4v3h-8" /><circle cx="7" cy="18" r="2" /><circle cx="17.5" cy="18" r="2" /></>,
  alerta: <path d="M12 3 2 20h20ZM12 10v4M12 17v.01" />,
  bajar: <path d="M12 3v12M7 10.500l5 5 5-5M4 21h16" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
};

export default function Icon({ name, className = 'w-4 h-4' }) {
  return (
    <svg className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
