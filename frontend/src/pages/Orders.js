import React, { useState, useEffect, useContext } from 'react';
import axiosInstance from '../config/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import './Orders.css';

const Orders = () => {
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

      const { data } = await axiosInstance.get('/api/orders/myorders', config);
      setOrders(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return '#ffc107';
      case 'Processing':
        return '#17a2b8';
      case 'Shipped':
        return '#007bff';
      case 'Delivered':
        return '#28a745';
      case 'Cancelled':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  if (loading) {
    return <div className="loading">Loading orders...</div>;
  }

  if (orders.length === 0) {
    return (
      <div className="no-orders">
        <h2>No orders yet</h2>
        <p>Start shopping to see your orders here!</p>
        <a href="/products" className="btn btn-primary">
          Browse Products
        </a>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <h1>My Orders</h1>

      <div className="orders-list">
        {orders.map((order) => (
          <div key={order._id} className="order-card">
            <div className="order-header">
              <div className="order-info">
                <h3>Order #{order._id.slice(-8).toUpperCase()}</h3>
                <p>Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="order-status" style={{ backgroundColor: getStatusColor(order.orderStatus) }}>
                {order.orderStatus}
              </div>
            </div>

            <div className="order-items">
              {order.items.map((item) => (
                <div key={item._id} className="order-item">
                  <img src={item.product.image} alt={item.product.name} />
                  <div className="order-item-details">
                    <h4>{item.product.name}</h4>
                    <p>Quantity: {item.quantity}</p>
                    <p className="item-price">₹{item.price} × {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="order-footer">
              <div className="order-address">
                <h4>Shipping Address</h4>
                <p>{order.shippingAddress.name}</p>
                <p>{order.shippingAddress.street}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.state}</p>
                <p>{order.shippingAddress.pincode}</p>
                <p>Phone: {order.shippingAddress.phone}</p>
              </div>

              <div className="order-summary">
                <h4>Order Summary</h4>
                <p>Payment Method: {order.paymentMethod}</p>
                <p>Payment Status: <span className={`payment-status ${order.paymentStatus.toLowerCase()}`}>
                  {order.paymentStatus}
                </span></p>
                <p className="order-total">Total Amount: ₹{order.totalAmount.toFixed(2)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
