import React from "react";
import logo from "../MovieLogo.png";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <div className="flex items-center border space-x-8 p-4">
      <img className="w-[50px]" src={logo} alt=" " />
      <Link to="/" className="text-blue-500 font-bold text-3xl">
        Home
      </Link>
      <Link to="/watchlist" className="text-blue-500 font-bold text-3xl">
        Watch List
      </Link>
    </div>
  );
};
export default Navbar;
