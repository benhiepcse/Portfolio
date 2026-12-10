export function PerceptionScene() {
  return (
    <div className="lens-art" aria-hidden="true">
      <div className="lens-assembly">
        <div className="lens-barrel" />
        <div className="lens-ring lens-ring-back" />
        <div className="lens-ring lens-ring-middle" />
        <div className="lens-ring lens-ring-front">
          <div className="lens-glass"><div className="lens-aperture" /></div>
        </div>
      </div>
    </div>
  );
}
