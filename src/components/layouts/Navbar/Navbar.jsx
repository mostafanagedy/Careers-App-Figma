import React from "react";
import navLogo from "../../../assets/Button container.png";
import style from "./Navbar.module.css";
const Navbar = () => {


  return (
    <>
      <nav>
        <div className=" container mt-3">
          <div className={style["nav-perent"]}>
            <div className="nav-logo">
              <img src={navLogo} alt="" />
            </div>
            <div className="nav-info d-flex">
              <ul className={`align-items-center d-flex ${style.links}`}>
                <li>
                  <a href="../pages/Home.jsx">Home</a>
                </li>
                <li>
                  <a href="#">Find Jobs</a>
                </li>
                <li>
                  <a href="#">About</a>
                </li>
                <li>
                  <a href="#">Contact</a>
                </li>
              </ul>
              <div className={` ${style.navBtn}`}>
                <button className={style.login}>Register</button>
                <button className={style.signUp}>Sign Up</button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
