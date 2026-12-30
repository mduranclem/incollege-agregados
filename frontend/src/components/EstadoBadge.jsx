// Cada estado se distingue con los colores de la marca; el rojo queda solo para rechazos y errores.
const CONFIG = {
  PENDIENTE_APROBACION: { label: 'Pendiente', color: 'badge-outline' },
  RECHAZADO:            { label: 'Rechazado', color: 'badge-red' },
  EN_PRODUCCION:        { label: 'En producción', color: 'badge-tint' },
  TERMINADO:            { label: 'Terminado', color: 'badge-green' },
  RECIBIDO_EN_LOCAL:    { label: 'En local', color: 'badge-black' },
  ENTREGADO:            { label: 'Entregado', color: 'badge-gray' },
};

export default function EstadoBadge({ estado }) {
  const c = CONFIG[estado] || { label: estado, color: 'badge-gray' };
  return <span className={`badge ${c.color}`}>{c.label}</span>;
}
