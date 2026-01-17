import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="font-semibold underline px-2 pb-3 flex flex-row justify-between">
      <Link to={'/'}>HOME</Link>
      <Link to={'/about'}>ABOUT</Link>
      <Link to={'/threats'}>THREATS</Link>
      <Link to={'/impacts'}>IMPACTS</Link>
      <Link to={'/tips'}>TIPS</Link>
    </div>
  );
}

export default Navbar;
