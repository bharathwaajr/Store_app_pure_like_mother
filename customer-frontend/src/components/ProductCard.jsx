export default function ProductCard({ product }) {
  return (
    <div className="border rounded p-4 shadow hover:shadow-lg transition">
      <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover mb-3 rounded" />
      <h2 className="text-xl font-semibold">{product.name}</h2>
      <p className="text-green-700 font-bold">${product.price.toFixed(2)}</p>
      <p className="mt-2 text-gray-600">{product.description}</p>
    </div>
  );
}
