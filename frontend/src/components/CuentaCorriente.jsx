import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { es } from 'date-fns/locale';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import Modal from './Modal';
import ReciboPago from './ReciboPago';
import Icon from './Icon';
import { formatFecha, hoyISO } from '../lib/fechas';

export default function CuentaCorriente({ pedido }) {
  const { usuario } = useAuth();
  const qc = useQueryClient();
  const [modalPago, setModalPago] = useState(false);
  const [monto, setMonto] = useState('');
  const [fecha, setFecha] = useState(hoyISO());
  const [notas, setNotas] = useState('');
  const [errorPago, setErrorPago] = useState('');
  const [reciboVisible, setReciboVisible] = useState(null); // pagoId

  const esAdmin = usuario?.rol === 'ADMINISTRADOR' || usuario?.rol === 'GERENTE';
  const puedeRegistrar = ['VENDEDOR', 'ADMINISTRADOR', 'GERENTE'].includes(usuario?.rol);

  const { data: resumen, isLoading } = useQuery({
    queryKey: ['pagos', pedido.id],
    queryFn: () => api.get(`/pedidos/${pedido.id}/pagos`).then((r) => r.data),
  });

  const registrarPago = useMutation({
    mutationFn: (data) => api.post(`/pedidos/${pedido.id}/pagos`, data).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['pagos', pedido.id] });
      setModalPago(false);
      setMonto('');
      setFecha(hoyISO());
      setNotas('');
      setErrorPago('');
    },
    onError: (err) => setErrorPago(err.response?.data?.error || 'Error al registrar pago'),
  });

  const eliminarPago = useMutation({
    mutationFn: (pagoId) => api.delete(`/pedidos/${pedido.id}/pagos/${pagoId}`).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['pagos', pedido.id] }),
  });

  function handleRegistrar(e) {
    e.preventDefault();
    setErrorPago('');
    if (!monto || Number(monto) <= 0) return setErrorPago('El monto debe ser mayor a cero');
    registrarPago.mutate({ monto: Number(monto), fecha, notas: notas || undefined });
  }

  if (isLoading) return null;

  const pagoConRecibo = reciboVisible ? resumen.pagos.find((p) => p.id === reciboVisible) : null;

  return (
    <div className="card space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="section-title">Cuenta corriente</h2>
        {puedeRegistrar && (
          <button onClick={() => setModalPago(true)} className="btn-primary text-xs py-1.5 px-3">
            + Registrar pago
          </button>
        )}
      </div>

      {/* Resumen financiero */}
      <div className="bg-surface rounded-lg p-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted">Costo total</span>
          <span className="text-fg font-medium">${resumen.costoTotal.toLocaleString('es-AR')}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted">Total pagado</span>
          <span className="text-brand font-medium">${resumen.totalPagado.toLocaleString('es-AR')}</span>
        </div>
        <div className="flex justify-between text-base border-t border-line pt-2 mt-1">
          <span className="font-bold text-fg">
            {resumen.saldado ? 'Estado' : 'Saldo restante'}
          </span>
          {resumen.saldado ? (
            <span className="font-bold text-brand bg-brand-tint px-2 py-0.5 rounded text-sm">
              ✓ Pagado en su totalidad
            </span>
          ) : (
            <span className="font-bold text-fg font-bold">${resumen.deudaRestante.toLocaleString('es-AR')}</span>
          )}
        </div>
      </div>

      {/* Tabla de pagos */}
      {resumen.pagos.length === 0 ? (
        <p className="text-faint text-sm">Sin pagos registrados</p>
      ) : (
        <div className="space-y-2">
          {resumen.pagos.map((pago) => (
            <div key={pago.id} className="flex items-center gap-3 text-sm border-b border-line pb-2 last:border-0">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-fg font-medium">${pago.monto.toLocaleString('es-AR')}</span>
                  {pago.notas && <span className="text-faint">· {pago.notas}</span>}
                </div>
                <div className="text-faint text-xs mt-0.5">
                  {formatFecha(pago.fecha, "d 'de' MMMM 'de' yyyy", { locale: es })}
                  {pago.creadoPor && ` · ${pago.creadoPor.nombre}`}
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => setReciboVisible(pago.id)}
                  className="text-xs btn-secondary py-1 px-2"
                >
                  <Icon name="imprimir" /> Recibo
                </button>
                {esAdmin && (
                  <button
                    onClick={() => eliminarPago.mutate(pago.id)}
                    disabled={eliminarPago.isPending}
                    aria-label="Eliminar pago"
                    className="text-xs btn-danger py-1 px-2"
                  >
                    <Icon name="borrar" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal registrar pago */}
      <Modal open={modalPago} onClose={() => { setModalPago(false); setErrorPago(''); }} title="Registrar pago">
        <form onSubmit={handleRegistrar} className="space-y-4">
          <div>
            <label className="label">Monto *</label>
            <input
              className="input"
              type="number"
              min="1"
              step="0.01"
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="label">Fecha</label>
            <input
              className="input"
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />
          </div>
          <div>
            <label className="label">Notas (opcional)</label>
            <input
              className="input"
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
              placeholder="Ej: Pago parcial, transferencia..."
            />
          </div>
          {errorPago && <p className="text-red-400 text-sm">{errorPago}</p>}
          <div className="flex gap-3">
            <button type="submit" className="btn-primary" disabled={registrarPago.isPending}>
              {registrarPago.isPending ? 'Guardando...' : 'Registrar'}
            </button>
            <button type="button" className="btn-secondary" onClick={() => { setModalPago(false); setErrorPago(''); }}>
              Cancelar
            </button>
          </div>
        </form>
      </Modal>

      {/* Recibo de pago individual */}
      {pagoConRecibo && (
        <Modal open={true} onClose={() => setReciboVisible(null)} title="Recibo de pago" size="lg">
          <ReciboPago pedido={pedido} pago={pagoConRecibo} resumen={resumen} />
          <button onClick={() => window.print()} className="btn-primary mt-3 no-print">Imprimir</button>
        </Modal>
      )}
    </div>
  );
}
