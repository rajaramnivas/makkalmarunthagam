import React, { useState, useEffect, useContext } from 'react';
import axiosInstance from '../../config/axiosConfig';
import { AuthContext } from '../../context/AuthContext';
import './AdminOrders.css';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      };

      const { data } = await axiosInstance.get('/api/orders', config);
      setOrders(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, orderStatus, paymentStatus) => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      };

      await axiosInstance.put(`/api/orders/${orderId}/status`, { orderStatus, paymentStatus }, config);
      alert('Order status updated successfully!');
      fetchOrders();
    } catch (error) {
      alert(error.response?.data?.message || 'Update failed');
    }
  };

  if (loading) {
    return <div className="loading">Loading orders...</div>;
  }

  return (
    <div className="admin-orders">
      <h1>Manage Orders</h1>

      <div className="orders-list">
        {orders.length === 0 ? (
          <div className="no-orders">No orders found</div>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div className="order-info">
                  <h3>Order #{order._id.slice(-8).toUpperCase()}</h3>
                  <p>Customer: {order.user?.name} ({order.user?.email})</p>
                  <p>Placed: {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="order-amount">
                  <h3>₹{order.totalAmount.toFixed(2)}</h3>
                  <p>{order.paymentMethod}</p>
                </div>
              </div>

              <div className="order-items">
                <h4>Order Items:</h4>
                {order.items.map((item) => (
                  <div key={item._id} className="order-item">
                    <span>{item.product?.name || 'Product'}</span>
                    <span>Qty: {item.quantity}</span>
                    <span>₹{item.price}</span>
                  </div>
                ))}
              </div>

              <div className="order-address">
                <h4>Shipping Address:</h4>
                <p>{order.shippingAddress.name}</p>
                <p>{order.shippingAddress.street}, {order.shippingAddress.city}</p>
                <p>{order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
                <p>Phone: {order.shippingAddress.phone}</p>
              </div>

              <div className="order-status-section">
                <div className="status-group">
                  <label>Order Status:</label>
                  <select
                    value={order.orderStatus}
                    onChange={(e) => updateOrderStatus(order._id, e.target.value, order.paymentStatus)}
                    className="status-select"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="status-group">
                  <label>Payment Status:</label>
                  <select
                    value={order.paymentStatus}
                    onChange={(e) => updateOrderStatus(order._id, order.orderStatus, e.target.value)}
                    className="status-select"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                    <option value="Failed">Failed</option>
                  </select>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
