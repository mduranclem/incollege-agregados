import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { format, parseISO, isBefore, addDays } from 'date-fns';
import { es } from 'date-fns/locale';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import api from '../api/client';
import EstadoBadge from '../components/EstadoBadge';
import { useAuth } from '../context/AuthContext';
import mascota from '../assets/mascota.webp';
import Icon from '../components/Icon';
import { formatFecha } from '../lib/fechas';

const LOCAL_LABEL = {
  PELLEGRINI: 'Pellegrini', SUR: 'Sur', NORTE: 'Norte', FISHERTON: 'Fisherton',
  SANTA_FE: 'Santa Fe', SAN_NICOLAS: 'San Nicolás', FABRICA: 'Fábrica',
};

function MetricCard({ label, value, tone, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-xl border p-4 text-left w-full transition-colors hover:border-brand ${tone}`}
    >
      <p className="text-sm font-bold">{label}</p>
      <p className="font-title font-bold text-6xl leading-none mt-2">{value}</p>
    </button>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { usuario } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => api.get('/pedidos/dashboard').then((r) => r.data),
  });

  if (isLoading) return <div className="flex justify-center mt-20"><div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin" /></div>;

  const { tomados = 0, enProduccion = 0, terminados = 0, entregados = 0, proximos = [] } = data || {};

  const hoy = new Date();
  const en7dias = addDays(hoy, 7);

  return (
    <div className="space-y-6">
      {/* Bienvenida */}
      <section className="impact relative overflow-hidden rounded-xl text-white px-6 py-7 sm:px-8 sm:min-h-[11rem] flex items-center">
        <div className="max-w-[62%]">
          <h1 className="font-title font-bold text-4xl sm:text-6xl leading-none">Hola, {usuario?.nombre?.split(' ')[0]}</h1>
          <p className="mt-3 text-sm sm:text-base">Así vienen los pedidos hoy.</p>
        </div>
        <img src={mascota} alt="" className="hidden sm:block absolute right-8 top-3 w-60 max-w-none" />
      </section>

      {/* Métricas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Total tomados" value={tomados} tone="bg-white border-white text-black" onClick={() => navigate('/en-proceso')} />
        <MetricCard label="En producción" value={enProduccion} tone="bg-card border-line text-fg" onClick={() => navigate('/en-proceso?estado=EN_PRODUCCION')} />
        <MetricCard label="Terminados" value={terminados} tone="bg-brand border-brand text-black hover:border-white" onClick={() => navigate('/terminados')} />
        <MetricCard label="Entregados" value={entregados} tone="bg-card border-line text-fg" onClick={() => navigate('/historial')} />
      </div>

      {/* Alertas de vencimiento */}
      {proximos.filter((p) => isBefore(new Date(p.fechaEntregaComprometida), en7dias)).length > 0 && (
        <div className="card border-l-8 border-l-brand">
          <h2 className="section-title flex items-center gap-2 mb-3"><Icon name="alerta" className="w-5 h-5" /> Entregas próximas a vencer (1 semana)</h2>
          <div className="space-y-2">
            {proximos
              .filter((p) => isBefore(new Date(p.fechaEntregaComprometida), en7dias))
              .map((p) => (
                <button
                  key={p.id}
                  onClick={() => navigate(`/pedidos/${p.id}`)}
                  className="w-full text-left flex items-center justify-between bg-surface rounded-lg px-3 py-2 hover:bg-surface transition-colors"
                >
                  <span className="text-sm text-fg">
                    {p.nombre} {p.apellido} — {p.colegio}
                  </span>
                  <span className="text-xs text-fg font-bold">
                    {formatFecha(p.fechaEntregaComprometida, 'dd/MM/yyyy')}
                  </span>
                </button>
              ))}
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Gráfico por mes */}
        <div className="card">
          <h2 className="section-title mb-4">Pedidos por mes</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={buildChartData(data?.pedidosPorMes)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2E3333" />
              <XAxis dataKey="mes" tick={{ fontSize: 11, fill: '#A9B0B0' }} />
              <YAxis tick={{ fontSize: 11, fill: '#A9B0B0' }} allowDecimals={false} />
              <Tooltip
                cursor={{ fill: '#1F2323' }}
                contentStyle={{ background: '#ffffff', border: 0, borderRadius: 8 }}
                labelStyle={{ color: '#000000' }}
                itemStyle={{ color: '#000000' }}
              />
              <Bar dataKey="total" fill="#00A099" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Próximas entregas */}
        <div className="card">
          <h2 className="section-title mb-4">Próximas entregas</h2>
          {proximos.length === 0 ? (
            <p className="text-faint text-sm">Sin entregas próximas</p>
          ) : (
            <div className="space-y-2">
              {proximos.map((p) => (
                <button
                  key={p.id}
                  onClick={() => navigate(`/pedidos/${p.id}`)}
                  className="w-full text-left flex items-center gap-3 p-2 rounded-lg hover:bg-surface transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-fg truncate">{p.nombre} {p.apellido}</p>
                    <p className="text-xs text-muted">{p.colegio} · {LOCAL_LABEL[p.localTomoPedido]}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-muted">{formatFecha(p.fechaEntregaComprometida, 'dd MMM', { locale: es })}</p>
                    <EstadoBadge estado={p.estado} />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function buildChartData(rawData) {
  if (!rawData?.length) return [];
  return rawData.map(({ mes, total }) => ({
    mes: format(parseISO(`${mes}-01`), 'MMM yy', { locale: es }),
    total: Number(total),
  }));
}
