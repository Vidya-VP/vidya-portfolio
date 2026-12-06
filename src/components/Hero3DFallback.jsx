export default function Hero3DFallback({ animate = true }) {
  return (
    <div className="orb-fallback" aria-hidden="true">
      <div className="orb-fallback__glow" />
      <div className="orb-fallback__ring" />
      <div className="orb-fallback__ring orb-fallback__ring--violet" />
      <div
        className="orb-fallback__core"
        style={animate ? undefined : { animation: 'none' }}
      />
    </div>
  )
}
