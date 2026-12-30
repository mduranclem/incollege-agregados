import logo from '../assets/logo.webp';

// El manual pide 180 px de ancho como mínimo y un margen libre del 10 % de la altura.
export default function Logo({ width = 190, className = '' }) {
  return (
    <img
      src={logo}
      alt="inCollege"
      width={width}
      height={Math.round((width * 278) / 640)}
      className={`block max-w-none shrink-0 ${className}`}
      style={{ margin: Math.ceil(width * 0.044) }}
    />
  );
}
