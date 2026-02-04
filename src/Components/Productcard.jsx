export default function ProductCard({ product, inCart, addToCart, removeFromCart }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition flex flex-col">
      <img src={product.image} alt={product.title} className="h-40 w-full object-contain mb-2" />
      <h2 className="font-bold text-sm">{product.title}</h2>
      <p className="text-gray-600 text-xs mt-1">{product.description.substring(0, 80)}...</p>
      <p className="font-semibold mt-2">${product.price}</p>
      {inCart ? (
        <button
          onClick={() => removeFromCart(product.id)}
          className="mt-auto bg-red-500 text-white py-1 px-2 rounded"
        >
          Remove from Cart
        </button>
      ) : (
        <button
          onClick={() => addToCart(product)}
          className="mt-auto bg-blue-500 text-white py-1 px-2 rounded"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
}
