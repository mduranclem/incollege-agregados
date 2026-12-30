import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import Logo from './Logo';
import { formatFecha } from '../lib/fechas';

const LOCAL_LABEL = { PELLEGRINI:'Pellegrini',SUR:'Sur',NORTE:'Norte',FISHERTON:'Fisherton',SANTA_FE:'Santa Fe',SAN_NICOLAS:'San Nicolás',FABRICA:'Fábrica' };

export default function Recibo({ pedido }) {
  const saldo = pedido.costoTotal - pedido.sena;
  const prendas = pedido.prendas || [];

  return (
    <div className="print-only bg-white text-black p-8 rounded-xl border border-[#DADEDE] border-t-8 border-t-brand font-sans max-w-md mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b-2 border-brand">
        <Logo className="-ml-2" />
        <p className="text-sm font-bold text-right">Local {LOCAL_LABEL[pedido.localTomoPedido]}</p>
      </div>

      <h2 className="section-title text-black mb-4">Comprobante de pedido</h2>

      <table className="w-full text-sm mb-4">
        <tbody>
          <tr className="border-b border-[#DADEDE]">
            <td className="py-1.5 text-[#555555] w-1/2">Nombre</td>
            <td className="py-1.5 font-medium">{pedido.nombre} {pedido.apellido}</td>
          </tr>
          {pedido.apodo && (
            <tr className="border-b border-[#DADEDE]">
              <td className="py-1.5 text-[#555555]">Apodo</td>
              <td className="py-1.5 font-medium">"{pedido.apodo}"</td>
            </tr>
          )}
          <tr className="border-b border-[#DADEDE]">
            <td className="py-1.5 text-[#555555]">Colegio</td>
            <td className="py-1.5 font-medium">{pedido.colegio}</td>
          </tr>
          <tr className="border-b border-[#DADEDE]">
            <td className="py-1.5 text-[#555555]">N° Contrato</td>
            <td className="py-1.5 font-medium">{pedido.numeroContrato}</td>
          </tr>
          {pedido.telefono && (
            <tr className="border-b border-[#DADEDE]">
              <td className="py-1.5 text-[#555555]">Teléfono</td>
              <td className="py-1.5 font-medium">{pedido.telefono}</td>
            </tr>
          )}
          <tr className="border-b border-[#DADEDE]">
            <td className="py-1.5 text-[#555555]">Prendas</td>
            <td className="py-1.5 font-medium">
              {prendas.map((p) => `${p.tipo} T:${p.talle}`).join(' · ')}
            </td>
          </tr>
          <tr className="border-b border-[#DADEDE]">
            <td className="py-1.5 text-[#555555]">Entrega comprometida</td>
            <td className="py-1.5 font-medium">
              {formatFecha(pedido.fechaEntregaComprometida, "d 'de' MMMM 'de' yyyy", { locale: es })}
            </td>
          </tr>
        </tbody>
      </table>

      <div className="bg-[#F1F4F4] rounded-lg p-4 space-y-2 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-[#555555]">Costo total</span>
          <span className="font-semibold">${pedido.costoTotal.toLocaleString('es-AR')}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-[#555555]">Seña abonada</span>
          <span className="font-semibold text-[#00706B]">-${pedido.sena.toLocaleString('es-AR')}</span>
        </div>
        <div className="flex justify-between text-base border-t border-[#DADEDE] pt-2 mt-2">
          <span className="font-bold">Saldo restante</span>
          <span className="font-bold text-black">${saldo.toLocaleString('es-AR')}</span>
        </div>
      </div>

      {pedido.observaciones && (
        <div className="mb-4 text-sm">
          <p className="text-[#555555] mb-1">Observaciones</p>
          <p className="text-black whitespace-pre-wrap">{pedido.observaciones}</p>
        </div>
      )}

      <p className="text-xs text-[#555555] text-center border-t border-[#DADEDE] pt-4">
        Este comprobante no tiene validez fiscal · Conservarlo hasta retirar el pedido
      </p>
      <p className="text-xs text-[#555555] text-center mt-1">
        Fecha: {format(new Date(), "dd/MM/yyyy HH:mm")}
      </p>
    </div>
  );
}
