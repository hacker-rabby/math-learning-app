export default function BigButton({ children, onClick, variant = 'primary', disabled = false }) {
  const variantClass = variant === 'primary' ? '' : variant
  return (
    <button className={`big-button ${variantClass}`} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
