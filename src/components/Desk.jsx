// `theme` is passed in rather than read from the document, so a second copy of the
// desk can be rendered in the opposite theme and revealed during a theme change.
export default function Desk({ theme }) {
  return (
    <div className="desk" data-theme={theme} aria-hidden="true">
      <div className="desk__day" />
      <div className="desk__night" />
      <div className="desk__grain" />
      <div className="desk__vignette" />
    </div>
  )
}
