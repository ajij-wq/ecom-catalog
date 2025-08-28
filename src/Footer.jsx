import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-5">
      <div className="container">
        <p className="mb-1">© {new Date().getFullYear()} MyShop. All Rights Reserved.</p>
        <p className="small">
          Built with ❤️ using React & Bootstrap
        </p>
      </div>
    </footer>
  );
};

export default Footer;
