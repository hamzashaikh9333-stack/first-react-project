import React from "react";

const Nav = () => {
  return (
    <div className="h-15 w-full bg-green-900 flex justify-between items-center px-5">
      <div className="h-13 w-13 border-none rounded-full bg-amber-300 overflow-hidden">
        <img className="w-full h-full" src="https://i.pinimg.com/736x/6e/9e/15/6e9e154a488eb7dc3590faa2d0ea01ef.jpg" alt="" />
      </div>
      <div className="h-12 w-100 text-xl flex justify-between items-center text-white">
        <h2>Menu</h2>
        <h2>Location</h2>
        <h2>About</h2>
        <h2>Contact</h2>
      </div>
      <div>
        <button className="h-10 w-20 bg-red-800 border-none rounded-md text-white">Login</button>
      </div>
    </div>
  );
};

export default Nav;
