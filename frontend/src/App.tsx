import { useState } from 'react';
import BookList from './Booklist';
import Cart from './Cart';

function App() {
  const [showCart, setShowCart] = useState(false);

  return (
    <>
      {/*Bootstrap 'd-none' (display: none) class to hide the BookList. 
        Because it doesn't unmount, it remembers your exact page and category! */}
      <div className={showCart ? 'd-none' : ''}>
        <BookList onGoToCart={() => setShowCart(true)} />
      </div>
      {/* Show the Cart only when showCart is true */}
      {showCart && (
        <Cart onContinueShopping={() => setShowCart(false)} />
      )}
    </>
  );
}
export default App;