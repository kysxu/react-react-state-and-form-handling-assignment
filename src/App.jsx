import { useState } from "react";
import "./App.css";
import ProductForm from "./components/ProductForm";

function App() {
  const [products, setProducts] = useState([]);

  const handleAddProduct = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  const handleDeleteProduct = (indexToDelete) => {
    setProducts(products.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Create Product</h1>
      </div>
      <ProductForm onAddProduct={handleAddProduct} />

      {products.length > 0 && (
        <div className="product-list" style={{ marginTop: "40px" }}>
          {products.map((product, index) => (
            <div key={index} className="product">
              <div
                className="delete-button"
                onClick={() => handleDeleteProduct(index)}
                title="Delete Product"
              >
                X
              </div>
              <img
                className="product-preview"
                src={product.image}
                alt={product.name}
                style={{
                  width: "150px",
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <h2
                  style={{
                    fontSize: "28px",
                    color: "var(--primary-color)",
                    marginBottom: "5px",
                  }}
                >
                  {product.name}
                </h2>
                <p
                  style={{
                    fontSize: "22px",
                    color: "var(--secondary-color)",
                    fontWeight: "bold",
                    marginBottom: "5px",
                  }}
                >
                  Price: {product.price} Baht
                </p>
                <p
                  style={{
                    fontSize: "18px",
                    color: "#333",
                    marginBottom: "5px",
                  }}
                >
                  {product.description}
                </p>
                <p
                  style={{
                    fontSize: "16px",
                    color: "#666",
                    fontStyle: "italic",
                  }}
                >
                  Owner: {product.email}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
