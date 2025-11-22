import "./Landing.css";
import EnterButton from "../../images/assets/enterButton.png";
import DST from "../../images/assets/DST.png";
import TDU from "../../images/assets/TDU.png";
import LeftMinerals from "../../images/assets/leftmineral.png";
import RightMinerals from "../../images/assets/rightmineral.png";
import Metals from "../../images/newassets/Metals and-1.png";
import Minerals from "../../images/newassets/Minerals.png";
import In from "../../images/newassets/in-1.png";
import Ayurveda from "../../images/newassets/Ayurveda-1.png";
import phorma from "../../images/newassets/pharmacrop.png";

import Introduction from "../introduction/Introduction";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="Landing">
      <div className="Landing-nav">
        <div>
          <img src={DST} alt="DST not found" />
        </div>

        <div>
          <img className="img-tdu" src={TDU} alt="TDU not found" />
        </div>
      </div>

      <div className="Landing-body">
        <div className="Landing-body-mineral-1">
          <div>
            <img src={Metals} alt="Metals not found" />
          </div>
          <div>
            <img src={Minerals} alt="Minerals not found" />
          </div>
        </div>
        <div className="Landing-body-mineral-2">
          <div>
            <img src={In} alt="Metals not found" />
          </div>
          <div>
            <img src={Ayurveda} alt="Minerals not found" />
          </div>
        </div>
        <div className="Landing-body-mineral-3">
          <img src={phorma} alt="Metals not found" />
        </div>
      </div>

      <div className="bottom-row">
        <img className="left-mineral" src={LeftMinerals} alt="Left Minerals" />

        <div className="enter-wrapper">
          <Link to="/introduction">
            <img src={EnterButton} alt="Enter" className="enter-btn" />
          </Link>
        </div>

        <img
          className="right-mineral"
          src={RightMinerals}
          alt="Right Minerals"
        />
      </div>
    </div>
  );
}
