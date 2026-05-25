export default function Icon({ id, size = 18, className = '', style }) {
  return (
    <svg
      className={`icon-svg ${className}`}
      style={{ width: size, height: size, verticalAlign: 'middle', ...style }}
    >
      <use href={`#${id}`} />
    </svg>
  );
}
