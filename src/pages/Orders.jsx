import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useOrders } from "../context/OrderContext";

function Orders() {
  const { orders } = useOrders();

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-16">

        <h1 className="text-5xl font-bold text-orange-500 mb-10">
          📦 My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-3xl font-bold">
              No Orders Yet
            </h2>

            <p className="text-gray-400 mt-4">
              Your placed orders will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-8">

            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-zinc-900 rounded-xl p-6 shadow-lg"
              >
                <div className="flex justify-between mb-5">
                  <div>
                    <h2 className="text-2xl font-bold text-orange-500">
                      Order #{order.id}
                    </h2>

                    <p className="text-gray-400">
                      Date: {order.date}
                    </p>
                  </div>

                  <div className="text-green-500 font-bold">
                    {order.status}
                  </div>
                </div>

                <div className="space-y-4">

                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between items-center border-b border-zinc-700 pb-3"
                    >
                      <div className="flex items-center gap-4">

                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />

                        <div>
                          <h3 className="font-bold text-lg">
                            {item.name}
                          </h3>

                          <p className="text-gray-400">
                            Qty: {item.quantity}
                          </p>
                        </div>

                      </div>

                      <div className="text-orange-500 font-bold text-xl">
                        ₹{item.price * item.quantity}
                      </div>
                    </div>
                  ))}

                </div>

                <div className="flex justify-between mt-6 text-2xl font-bold">
                  <span>Total</span>
                  <span className="text-orange-500">
                    ₹{order.total}
                  </span>
                </div>

              </div>
            ))}

          </div>
        )}

      </div>

      <Footer />
    </div>
  );
}

export default Orders;