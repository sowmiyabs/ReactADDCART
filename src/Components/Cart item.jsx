export default function CartItem({ item, updateQuantity, removeFromCart }) {
  return (
    <div className="flex justify-between items-center border p-2 rounded">
      <div>
        <h2 className="font-semibold">{item.title}</h2>
        <p>${item.price} x {item.quantity} = ${(item.price * item.quantity).toFixed(2)}</p>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          disabled={item.quantity === 1}
          className="px-2 py-1 bg-gray-200 rounded"
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="px-2 py-1 bg-gray-200 rounded"
        >
          +
        </button>
        <button
          onClick={() => removeFromCart(item.id)}
          className="px-2 py-1 bg-red-500 text-white rounded"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
