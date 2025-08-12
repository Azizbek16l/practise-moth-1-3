import { BsCart4 } from "react-icons/bs";

function Card({rasm,nom,narx,izoh,}) {
  return (
    <div className="card">
    <img src={rasm} />
    <h3 id="title">{nom}</h3>
    <span id="price">{narx}$</span>
    <p id="description">{izoh}</p>
    <button> <BsCart4 /> Add to cart</button>
    </div>
  )
}

export default Card