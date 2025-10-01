import { useState, useEffect, use } from 'react'
import './Home.css' 
import { Navbar } from '../../../components/navbar.jsx';
import { CardProduct } from '../../../components/cardProduct.jsx';
import { getProductApi } from '../api/product.api.js';
import { CardSkeletonProduct } from '../../../components/cardSkeletonProduct.jsx';
const productDefault = {
  title: "zapatos adidas",
  price: 109.95,
  image : "https://img.kwcdn.com/product/Fancyalgo/VirtualModelMatting/a3e238b48eece03960496d1f7d774bbc.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",
  rating : { rate: 3.9}
}


function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
const fetchProducts = async () => {
  setLoading(true);
 try {
  const dataProducts = await getProductApi();
 setProducts(dataProducts);
 } catch (error) {
  alert(error.message);
 } finally {
  setLoading(false);
 }
}



  useEffect(() => {
    fetchProducts();
}, []);

  return (
    <>
      <Navbar />

      <div className="p-4">
    <nav aria-label="Breadcrumb" className="pl-5 mt-4 mb-4">
  <ol className="breadcrumb">
    <li className="breadcrumb-item">
      <a href="#">Inicio</a>
    </li>
    <li className="breadcrumb-item">
      <a href="#">Productos</a>
    </li>
  </ol>
</nav>  
  

<section className="container-fluid mt-4 p-4 border-1 border-top border-secondary">

<div className="row" id="products-list">
  {loading ? [1,2,3,4,5,6,7,8].map(item => <CardSkeletonProduct key={item} />) : null}
  {products.map(product => <CardProduct producto={product} key={product.id}/> )}
  
</div>

</section>
</div>
    </>
  )

}
export default App
