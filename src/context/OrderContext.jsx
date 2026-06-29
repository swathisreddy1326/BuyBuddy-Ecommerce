import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const OrderContext = createContext();

export function OrderProvider({ children }) {
  // Load orders from localStorage
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  // Save orders whenever they change
  useEffect(() => {
    localStorage.setItem(
      "orders",
      JSON.stringify(orders)
    );
  }, [orders]);

  // Place Order
  const placeOrder = (cartItems, total) => {
    const newOrder = {
      id: "BB" + Date.now(),
      items: cartItems,
      total,
      status: "Processing",
      date: new Date().toLocaleDateString(),
    };

    setOrders((prevOrders) => [
      ...prevOrders,
      newOrder,
    ]);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        placeOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  return useContext(OrderContext);
}