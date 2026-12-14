
import christmasParade from '../Assets/christmas-parade.gif.gif'

export default function Snowfall() {
  return (
    <div className="premium-christmas-overlay">
      <div className="premium-snow"></div>

      <div className="premium-stars">
        <span>✦</span>
        <span>✧</span>
        <span>✦</span>
        <span>✧</span>
      </div>

      <div className="realistic-christmas-parade">
        <img
          src={christmasParade}
          alt="Santa running with two children"
        />
      </div>
    </div>
  )
}
