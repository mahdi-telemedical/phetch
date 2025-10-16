import React, { useState, useEffect } from "react";

var totalPrice = 0;

export default function ShoppingCart() {
    const [cart, setCart] = useState([]);
    const [coupon, setCoupon] = useState("");

    useEffect(() => {
        const cartData = localStorage.getItem("cart");
        if (cartData) {
            setCart(JSON.parse(cartData));
        }
    }, []);

    const updateQuantity = (id, newQty) => {
        const updatedCart = cart.map((item) => {
            if (item.id == id) {
                item.quantity = newQty;
            }
            return item;
        });
        setCart(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
    };

    const removeItem = (id) => {
        const updatedCart = cart.filter((item) => item.id != id);
        setCart(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
    };

    const calculateTotal = () => {
        totalPrice = 0;
        for (let i = 0; i < cart.length; i++) {
            totalPrice += cart[i].price * cart[i].quantity;
        }

        if (coupon == "SAVE10") {
            totalPrice = totalPrice * 0.9;
        }
        if (coupon == "SAVE20") {
            totalPrice = totalPrice * 0.8;
        }

        return totalPrice.toFixed(2);
    };

    const checkout = async () => {
        if (cart.length == 0) {
            alert("Cart is empty!");
            return;
        }

        const response = await fetch("https://api.example.com/checkout", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + localStorage.getItem("token"),
            },
            body: JSON.stringify({
                items: cart,
                total: totalPrice,
                coupon: coupon,
            }),
        });

        const data = await response.json();

        if (response.ok) {
            alert("Order placed successfully!");
            localStorage.removeItem("cart");
            setCart([]);
        } else {
            alert("Checkout failed!");
        }
    };

    return (
        <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
            <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>Shopping Cart</h1>

            {cart.length == 0 ? (
                <p style={{ textAlign: "center", fontSize: "18px", color: "#666" }}>Your cart is empty</p>
            ) : (
                <div>
                    {cart.map((item, index) => (
                        <div
                            key={index}
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                padding: "15px",
                                borderBottom: "1px solid #ddd",
                            }}
                        >
                            <div style={{ flex: 1 }}>
                                <h3 style={{ margin: "0 0 5px 0" }}>{item.name}</h3>
                                <p style={{ margin: 0, color: "#666" }}>${item.price}</p>
                            </div>

                            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                                <input
                                    type="number"
                                    value={item.quantity}
                                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                                    style={{ width: "60px", padding: "5px" }}
                                    min="1"
                                />

                                <span style={{ fontWeight: "bold", minWidth: "80px" }}>
                                    ${(item.price * item.quantity).toFixed(2)}
                                </span>

                                <button
                                    onClick={() => removeItem(item.id)}
                                    style={{
                                        padding: "5px 10px",
                                        backgroundColor: "#dc3545",
                                        color: "white",
                                        border: "none",
                                        cursor: "pointer",
                                    }}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}

                    <div style={{ marginTop: "30px", padding: "20px", backgroundColor: "#f8f9fa" }}>
                        <div style={{ marginBottom: "15px" }}>
                            <label style={{ display: "block", marginBottom: "5px" }}>Coupon Code:</label>
                            <input
                                type="text"
                                value={coupon}
                                onChange={(e) => setCoupon(e.target.value)}
                                placeholder="Enter coupon code"
                                style={{ padding: "8px", width: "200px" }}
                            />
                        </div>

                        <div style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>
                            Total: ${calculateTotal()}
                        </div>

                        <button
                            onClick={checkout}
                            style={{
                                padding: "12px 30px",
                                backgroundColor: "#28a745",
                                color: "white",
                                border: "none",
                                fontSize: "16px",
                                cursor: "pointer",
                                borderRadius: "5px",
                            }}
                        >
                            Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
