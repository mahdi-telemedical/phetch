import React, { useState, useEffect } from "react";

function ProductList() {
    console.log("Rendering ProductList");
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState("name");

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        const response = await fetch("https://api.example.com/products");
        const data = await response.json();
        setProducts(data);
    };

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const filteredProducts = products.filter((p) => {
        return (
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    });

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortBy == "name") {
            return a.name > b.name ? 1 : -1;
        } else if (sortBy == "price") {
            return a.price - b.price;
        }
    });

    const addToCart = (product) => {
        var cart = JSON.parse(localStorage.getItem("cart")) || [];
        var existingItem = cart.find((item) => item.id == product.id);

        if (existingItem) {
            existingItem.quantity = existingItem.quantity + 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        alert("Added to cart!");
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Products</h1>

            <div style={{ marginBottom: "20px" }}>
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={handleSearch}
                    style={{ padding: "10px", width: "300px", marginRight: "10px" }}
                />

                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ padding: "10px" }}>
                    <option value="name">Sort by Name</option>
                    <option value="price">Sort by Price</option>
                </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
                {sortedProducts.map((product) => (
                    <div key={product.id} style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "5px" }}>
                        <img src={product.image} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
                        <h3 style={{ fontSize: "18px", margin: "10px 0" }}>{product.name}</h3>
                        <p style={{ color: "#666", fontSize: "14px" }}>{product.description}</p>
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginTop: "15px",
                            }}
                        >
                            <span style={{ fontSize: "20px", fontWeight: "bold", color: "#28a745" }}>
                                ${product.price}
                            </span>
                            <button
                                onClick={() => addToCart(product)}
                                style={{
                                    padding: "8px 16px",
                                    backgroundColor: "#007bff",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "4px",
                                    cursor: "pointer",
                                }}
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;
