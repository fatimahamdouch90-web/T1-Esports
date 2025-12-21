import React from "react";
import "../styles/loader.css";

function Loader() {
  return (
    <div className="loader">
      <div className="t1-logo">
        <span className="t1">T1</span>
      </div>

      <div className="charge-bar">
        <div className="charge-fill" />
      </div>

      <div className="loader-text">Charging Power…</div>
    </div>
  );
}

export default Loader;
