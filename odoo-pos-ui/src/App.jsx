import { useState } from 'react';
import { odooCall } from './odooApi';

function App() {
  const [db] = useState("odoo888"); // Your DB Name
  const [email, setEmail] = useState("admin");
  const [password, setPassword] = useState("admin");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [products, setProducts] = useState([]);
  const [uid, setUid] = useState(null);

  // 1. LOGIN FUNCTION
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const data = await odooCall('/web/session/authenticate', {
        db: db,
        login: email,
        password: password,
      });
      
      if (data.uid) {
        setUid(data.uid);
        setIsLoggedIn(true);
        alert("Login Successful!");
        fetchProducts();
      }
    } catch (error) {
      console.error(error);
      alert("Login Failed: " + (error.data?.message || error.message));
    }
  };

  // 2. FETCH PRODUCTS FUNCTION
  const fetchProducts = async () => {
    try {
      // We use 'execute_kw' via the '/web/dataset/call_kw' endpoint
      const productData = await odooCall('/web/dataset/call_kw/product.product/search_read', {
        model: 'product.product',
        method: 'search_read',
        args: [], // Domain (empty list = all products)
        kwargs: {
          fields: ['name', 'list_price', 'id'],
          limit: 10
        }
      });
      setProducts(productData);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Custom Odoo POS</h1>
      
      {!isLoggedIn ? (
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', width: '300px', gap: '10px' }}>
          <input 
            type="text" 
            placeholder="Database Name" 
            value={db} 
            readOnly // Hardcoded for simplicity
            style={{ padding: '8px' }}
          />
          <input 
            type="text" 
            placeholder="Email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            style={{ padding: '8px' }}
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            style={{ padding: '8px' }}
          />
          <button type="submit" style={{ padding: '10px', background: '#714B67', color: 'white', border: 'none' }}>
            Login to Odoo
          </button>
        </form>
      ) : (
        <div>
          <h2>Product List</h2>
          <button onClick={fetchProducts}>Refresh List</button>
          <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            {products.map(p => (
              <div key={p.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
                <h3>{p.name}</h3>
                <p style={{ color: 'green', fontWeight: 'bold' }}>${p.list_price}</p>
                <button>Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;