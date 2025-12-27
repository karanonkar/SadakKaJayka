import React from 'react'
import "./Header.css"

const Header = () => {
  return (
    <div className="header">
      <div className="header-content">
        <h2>Order your favourite street food here</h2>
        <p>
          From your favorite street vendors to your home, we bring you real
          flavors at lightning speed.
        </p>
        <button>View Menu</button>
      </div>
    </div>
  );
}

export default Header