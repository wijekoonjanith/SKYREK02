export default function ProductCard(props) {
  return (
    <div className="border-4 border-blue-500 m-2 p-4">
      <h4>Product Card Component</h4>
      <h2>{props.name }</h2>
      <img src={props.image} className="border-5 border-red-50
      "></img>
      <p>{props.price}</p>
      <button className="bg-fuchsia-400">Add to cart</button>
    </div>
  )
}