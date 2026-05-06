import { useCart } from '../context/CartContext.jsx'

export default function CartSidebar({ isOpen, onClose }) {
  const { items, removeFromCart, updateItem, subTotal, totalItems } = useCart()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex justify-end overflow-hidden">
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300">
        <div className="flex items-center justify-between border-b border-black/5 px-6 py-6">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold text-black">Your Cart</h2>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500">{totalItems} items</p>
          </div>
          <button 
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/5 text-gray-500 transition hover:bg-gray-50 hover:text-black"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center space-y-4 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-50">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <div className="space-y-2">
                <p className="text-lg font-medium text-black">Your cart is empty</p>
                <p className="text-sm text-gray-500">Add some pieces to start your curated collection.</p>
              </div>
              <button 
                onClick={onClose}
                className="mt-4 rounded-xl bg-black px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-gray-800"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="h-24 w-20 flex-shrink-0 overflow-hidden rounded-2xl bg-gray-100">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-black">{item.name}</h3>
                        <p className="text-[10px] uppercase tracking-[0.1em] text-gray-400">{item.category}</p>
                      </div>
                      <p className="text-sm font-semibold text-black">${item.price}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => updateItem(item.id, item.quantity - 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-black/5 bg-gray-50 text-gray-600 transition hover:bg-gray-100"
                        >
                          -
                        </button>
                        <span className="text-xs font-semibold">{item.quantity}</span>
                        <button 
                          onClick={() => updateItem(item.id, item.quantity + 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-black/5 bg-gray-50 text-gray-600 transition hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-[10px] font-semibold uppercase tracking-[0.1em] text-red-500 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-black/5 px-6 py-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Subtotal</span>
              <span className="text-xl font-semibold text-black">${subTotal.toFixed(2)}</span>
            </div>
            <p className="text-[10px] text-gray-400">Shipping and taxes calculated at checkout.</p>
            <button className="w-full rounded-2xl bg-black py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-gray-800">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
