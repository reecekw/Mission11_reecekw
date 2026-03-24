import { useCart } from './CartContext';

// We pass a function as a prop so this component can tell the main App to hide the cart
export default function Cart({ onContinueShopping }: { onContinueShopping: () => void }) {
  const { cart, removeFromCart, totalPrice } = useCart();

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Your Shopping Cart</h2>
      
      {cart.length === 0 ? (
        <div className="alert alert-info">Your cart is currently empty.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-bordered align-middle">
            <thead className="table-dark">
              <tr>
                <th>Book Title</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Subtotal</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.bookId}>
                  <td className="fw-bold">{item.title}</td>
                  <td>{item.quantity}</td>
                  <td>${item.price.toFixed(2)}</td>
                  {/* Calculate Subtotal */}
                  <td>${(item.quantity * item.price).toFixed(2)}</td>
                  <td>
                    <button 
                      className="btn btn-sm btn-danger" 
                      onClick={() => removeFromCart(item.bookId)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="table-light">
                <td colSpan={3} className="text-end fw-bold">Grand Total:</td>
                <td className="fw-bold text-success">${totalPrice.toFixed(2)}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="d-flex justify-content-between mt-4">
        <button className="btn btn-secondary" onClick={onContinueShopping}>
          &larr; Continue Shopping
        </button>
        <button className="btn btn-success" disabled={cart.length === 0}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}