export default function StampHelp({ allowSlide = true }: { allowSlide?: boolean }) {
  return <details className="stamp-help">
    <summary>Help</summary>
    <div className="stamp-help-content">
      <p><strong>Place</strong> Tap for an uneven first impression.</p>
      <p><strong>Rock</strong> Press around the placed stamp to fill dry patches.</p>
      {allowSlide && <p><strong>Slide</strong> Drag a lifted stamp. Slower movement leaves more ink.</p>}
      <p><strong>Turn</strong> Set the angle, or scroll over the paper. Arrow keys also turn the stamp.</p>
      <p><strong>Lift</strong> Choose Lift stamp or press Esc before placing it elsewhere.</p>
    </div>
  </details>
}
