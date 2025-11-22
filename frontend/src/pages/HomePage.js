import "./Home.css";
import { Link } from "react-router-dom";

import yentra from "../images/newassets/yentra.png";
import puta from "../images/newassets/puta.png";
import musha from "../images/newassets/musha.png";
import koshthi from "../images/newassets/koshthi.png";
import drugs from "../images/newassets/drugs.png";

export default function HomePage() {
  return (
    <div className="icons-container">
      <ul>
        <li><Link to="/yantra"><img src={yentra} alt="yantra" /></Link></li>
        <li><Link to="/puta"><img src={puta} alt="puta" /></Link></li>
        <li><Link to="/musha"><img src={musha} alt="musha" /></Link></li>
        <li><Link to="/koshthi"><img src={koshthi} alt="koshthi" /></Link></li>
        <li><Link to="/drugs"><img src={drugs} alt="drugs" /></Link></li>
      </ul>
    </div>
  );
}
