import { format } from 'date-fns';

// Las fechas elegidas en un calendario se guardan como medianoche UTC. En Argentina (UTC-3)
// eso es el día anterior a las 21:00, así que se leen por su día y no por su hora.
const SOLO_DIA = /^(\d{4})-(\d{2})-(\d{2})T00:00:00(\.000)?Z$/;

export function formatFecha(valor, patron = 'dd/MM/yyyy', opciones) {
  const m = SOLO_DIA.exec(valor);
  return format(m ? new Date(+m[1], m[2] - 1, +m[3]) : new Date(valor), patron, opciones);
}

// Muestra la hora solo si se registró una.
export function formatFechaHora(valor) {
  return formatFecha(valor, SOLO_DIA.test(valor) ? 'dd/MM/yyyy' : 'dd/MM/yyyy HH:mm');
}

// Día de hoy según el reloj local, para inputs type="date".
export function hoyISO() {
  return format(new Date(), 'yyyy-MM-dd');
}
