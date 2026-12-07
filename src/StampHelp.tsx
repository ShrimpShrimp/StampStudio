export const pressureHint = 'Press and hold inside the circle. Keep holding as you move around the edge to fill in light spots.'

export default function StampHelp({ allowSlide = true }: { allowSlide?: boolean }) {
  return <details className="stamp-help">
    <summary>Stamping help</summary>
    <div className="stamp-help-content">
      <p><strong>Place</strong> Click or tap the paper. The first print will be uneven.</p>
      <p><strong>Even out the ink</strong> {pressureHint}</p>
      {allowSlide && <p><strong>Smear</strong> Start on a new spot and drag. Slower movement leaves more ink.</p>}
      <p><strong>Turn</strong> Set the angle, or scroll over the paper. Arrow keys also turn the stamp.</p>
      <p><strong>Lift</strong> Choose Lift stamp or press Esc before placing it elsewhere.</p>
    </div>
  </details>
}
