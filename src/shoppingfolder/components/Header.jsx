
const Header = () => {
  return (
    <div>
      <div className="header-content">
        <div className="left">
            <h1>My Shopping Site</h1>
        </div>
         <div className="center">
            <ul>
              <li>Women</li>
              <li>Men</li>
              <li>Kids</li>
              <li>Beauty</li>
            </ul>
         </div>
         <div className="search-bar">
            <input type="text" placeholder="Search for products..." />
            <button>Search</button>
         </div>
        <div className="right">
            <div className="sign-in">signin / signup</div>
            <div className="cart">Cart</div>
        </div>
      </div>
     
    </div>
  );
};

export default Header;