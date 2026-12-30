import Icon from './Icon';

const ETAPA_LABEL = {
  CORTE: 'Corte',
  UNION: 'Unión',
  BORDADO: 'Bordado',
  ESTAMPADO: 'Estampado',
  CONFECCION: 'Confección',
  TERMINADO: 'Terminado',
  ENTREGA_A_LOCAL: 'Entrega a local',
};

export default function ProgresoPrendas({ prendas, compact = false }) {
  if (!prendas?.length) return null;

  return (
    <div className="space-y-2">
      {prendas.map((prenda) => {
        const total = prenda.etapas.length;
        const completas = prenda.etapas.filter((e) => e.completada).length;
        const pct = total ? Math.round((completas / total) * 100) : 0;

        return (
          <div key={prenda.id}>
            <div className="flex items-center justify-between text-xs text-muted mb-1">
              <span className="inline-flex items-center gap-1.5 font-bold text-fg-soft">
                <Icon name={['REMERA', 'CHOMBA'].includes(prenda.tipo) ? 'remera' : 'abrigo'} /> {prenda.tipo} T:{prenda.talle}
              </span>
              <span>{completas}/{total} etapas</span>
            </div>
            <div className="h-2 bg-[#3A4141] rounded-full overflow-hidden">
              <div
                className="h-full bg-brand rounded-full transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            {!compact && (
              <div className="flex gap-1 mt-1 flex-wrap">
                {prenda.etapas.map((e) => (
                  <span
                    key={e.id}
                    title={ETAPA_LABEL[e.nombre]}
                    className={`text-xs px-1.5 py-0.5 rounded ${
                      e.completada
                        ? 'bg-brand-tint text-brand'
                        : 'bg-surface text-muted'
                    }`}
                  >
                    {ETAPA_LABEL[e.nombre]}
                  </span>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
