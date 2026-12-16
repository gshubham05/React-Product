
import React, { useState } from "react";
import "./MyAccount.css";

function MyAccount() {
  const [activeTab, setActiveTab] = useState("overview");

  const [user, setUser] = useState({
    name: "Abhinav Pal",
    email: "abhinav@example.com",
    phone: "+91 9876543210",
    address: "Rishikesh, Uttarakhand, India",
  });

  const [editing, setEditing] = useState(false);

  const orders = [
    {
      id: "#GA1024",
      product: "Classic Navy T-Shirt",
      date: "12 Dec 2026",
      price: "₹799",
      status: "Delivered",
    },
    {
      id: "#GA1025",
      product: "Premium Casual Shoes",
      date: "14 Dec 2026",
      price: "₹1,499",
      status: "Processing",
    },
    {
      id: "#GA1026",
      product: "Everyday Backpack",
      date: "15 Dec 2026",
      price: "₹999",
      status: "Shipped",
    },
  ];

  const menuItems = [
    { id: "overview", label: "Overview", icon: "▦" },
    { id: "profile", label: "Personal Information", icon: "♙" },
    { id: "orders", label: "My Orders", icon: "▤" },
    { id: "wishlist", label: "My Wishlist", icon: "♡" },
    { id: "addresses", label: "Saved Addresses", icon: "⌖" },
    { id: "settings", label: "Account Settings", icon: "⚙" },
  ];

  function handleChange(e) {
    const { name, value } = e.target;

    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSave() {
    setEditing(false);
    alert("Demo profile updated successfully!");
  }

  function renderProfile() {
    return (
      <div className="ma-panel">
        <div className="ma-panel-heading">
          <div>
            <h2>Personal Information</h2>
            <p>Manage your personal details.</p>
          </div>

          <button
            className="ma-primary-btn"
            onClick={() => editing ? handleSave() : setEditing(true)}
          >
            {editing ? "Save Changes" : "Edit Profile"}
          </button>
        </div>

        <div className="ma-profile-form">
          {[
            { label: "Full Name", name: "name" },
            { label: "Email Address", name: "email" },
            { label: "Phone Number", name: "phone" },
            { label: "Address", name: "address" },
          ].map((field) => (
            <div className="ma-field" key={field.name}>
              <label>{field.label}</label>
              <input
                name={field.name}
                value={user[field.name]}
                onChange={handleChange}
                disabled={!editing}
              />
            </div>
          ))}
        </div>

        {editing && (
          <button className="ma-secondary-btn" onClick={() => setEditing(false)}>
            Cancel
          </button>
        )}
      </div>
    );
  }

  function renderOrders() {
    return (
      <div className="ma-panel">
        <div className="ma-panel-heading">
          <div>
            <h2>My Orders</h2>
            <p>Track and manage your recent purchases.</p>
          </div>
        </div>

        <div className="ma-order-list">
          {orders.map((order) => (
            <div className="ma-order" key={order.id}>
              <div>
                <span className="ma-order-id">{order.id}</span>
                <h3>{order.product}</h3>
                <p>{order.date}</p>
              </div>

              <div className="ma-order-right">
                <strong>{order.price}</strong>
                <span className={`ma-status ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function renderContent() {
    switch (activeTab) {
      case "profile":
        return renderProfile();

      case "orders":
        return renderOrders();

      case "wishlist":
        return (
          <div className="ma-panel">
            <h2>My Wishlist ♡</h2>
            <p>Your saved favourite products will appear here.</p>
            <div className="ma-empty">♡<span>Your wishlist is empty.</span></div>
          </div>
        );

      case "addresses":
        return (
          <div className="ma-panel">
            <h2>Saved Addresses</h2>
            <div className="ma-address-card">
              <span className="ma-address-label">HOME</span>
              <h3>{user.name}</h3>
              <p>{user.address}</p>
              <p>{user.phone}</p>
            </div>
          </div>
        );

      case "settings":
        return (
          <div className="ma-panel">
            <h2>Account Settings</h2>
            <p>Manage your account preferences.</p>
            <div className="ma-setting-row">
              <div>
                <h3>Email Notifications</h3>
                <p>Receive updates about your orders.</p>
              </div>
              <span>Enabled</span>
            </div>
            <div className="ma-setting-row">
              <div>
                <h3>Account Privacy</h3>
                <p>Your demo profile is stored only in this page's state.</p>
              </div>
              <span>Private</span>
            </div>
          </div>
        );

      default:
        return (
          <>
            <div className="ma-welcome">
              <div>
                <span>YOUR ACCOUNT</span>
                <h2>Welcome back, {user.name.split(" ")[0]}!</h2>
                <p>Here's what's happening with your account.</p>
              </div>
              <div className="ma-welcome-icon">✦</div>
            </div>

            <div className="ma-stats">
              <div className="ma-stat-card">
                <span>Total Orders</span>
                <h2>12</h2>
                <small>All your purchases</small>
              </div>

              <div className="ma-stat-card">
                <span>Wishlist Items</span>
                <h2>08</h2>
                <small>Saved favourites</small>
              </div>

              <div className="ma-stat-card">
                <span>Pending Orders</span>
                <h2>02</h2>
                <small>On their way</small>
              </div>
            </div>

            <div className="ma-panel">
              <div className="ma-panel-heading">
                <div>
                  <h2>Recent Orders</h2>
                  <p>Your latest shopping activity.</p>
                </div>
                <button
                  className="ma-text-btn"
                  onClick={() => setActiveTab("orders")}
                >
                  View All →
                </button>
              </div>

              {orders.slice(0, 2).map((order) => (
                <div className="ma-order" key={order.id}>
                  <div>
                    <span className="ma-order-id">{order.id}</span>
                    <h3>{order.product}</h3>
                    <p>{order.date}</p>
                  </div>
                  <div className="ma-order-right">
                    <strong>{order.price}</strong>
                    <span className={`ma-status ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        );
    }
  }

  return (
    <div className="ma-page">
      <div className="ma-header">
        <div>
          <span>GREENAUTH / MY ACCOUNT</span>
          <h1>My Account</h1>
        </div>
        <div className="ma-header-user">
          <div className="ma-avatar">A</div>
          <div>
            <strong>{user.name}</strong>
            <small>Customer Account</small>
          </div>
        </div>
      </div>

      <div className="ma-layout">
        <aside className="ma-sidebar">
          <div className="ma-user-card">
            <div className="ma-avatar ma-large-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </div>

          <nav className="ma-menu">
            {menuItems.map((item) => (
              <button
                key={item.id}
                className={activeTab === item.id ? "active" : ""}
                onClick={() => setActiveTab(item.id)}
              >
                <span>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <button
            className="ma-logout"
            onClick={() => alert("Demo logout clicked!")}
          >
            ↪ Sign Out
          </button>
        </aside>

        <main className="ma-main">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default MyAccount;
