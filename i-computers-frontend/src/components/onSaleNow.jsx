import ProductCard from "./productCard";



export default function OnSaleNow() {
  return (
    <div className="onSale">
      <h4 className="compo">Product Card Component new</h4>
      <ProductCard 
        name="mac book 01"
        image="https://picsum.photos/seed/picsum/200/300"
        price="1000" />
      <ProductCard 
        name="mac book 02"
        image="https://picsum.photos/200/300/?blur"
        price="500"/>
     
    

    </div>
  )
}   
