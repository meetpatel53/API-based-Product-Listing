import React from "react";
import ProductList from "./components/ProductList";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Product Store</h1>
      <ProductList />
    </div>
  );
}

export default App;