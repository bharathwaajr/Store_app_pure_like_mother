import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-green-700 text-white p-4 flex justify-between">
      <div className="font-bold text-xl">Organic Store</div>
      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        {/* Add links like Shop, About, Contact */}
      </div>
    </nav>
  );
}
