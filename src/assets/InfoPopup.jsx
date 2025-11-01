import React from "react";
import { IoMdInformationCircleOutline } from "react-icons/io";
import "./InfoPopup.css";

function InfoPopup({ definition }) {
  return (
    <span className="info-wrapper">
      <IoMdInformationCircleOutline className= "info-icon"/>
      <div className="info-popup">{definition}</div>
    </span>
  );
}

export default InfoPopup;
