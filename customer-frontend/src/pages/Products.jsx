import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import Navbar from '../components/Navbar';
import axios from 'axios';

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // For now, using placeholder data, replace with your API later
    axios.get('https://fakestoreapi.com/products?limit=6')
      .then(response => setProducts(response.data))
      .catch(error => console.error(error));
  }, []);

  return (
    <>
      <Navbar />
      <main className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </main>
    </>
  );
}
