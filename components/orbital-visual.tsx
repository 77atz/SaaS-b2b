export function OrbitalVisual() {
  return (
    <div className="orbital-scene" aria-hidden="true">
      <div className="orbital-glow" />
      <div className="orbit orbit-one">
        <span className="orbit-planet planet-violet" />
      </div>
      <div className="orbit orbit-two">
        <span className="orbit-planet planet-cyan" />
      </div>
      <div className="orbit orbit-three">
        <span className="orbit-planet planet-white" />
      </div>
      <div className="orbit-core">
        <span />
      </div>
    </div>
  );
}
