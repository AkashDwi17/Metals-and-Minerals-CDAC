import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="fullscreen-bg">

      <div className="icons-container">
        <ul>

          <li>
            <Link to="/yantra">
              <img src={yentra} alt="Yantra" />
            </Link>
          </li>

          <li>
            <Link to="/puta">
              <img src={puta} alt="Puta" />
            </Link>
          </li>

          <li>
            <Link to="/musha">
              <img src={musha} alt="Musha" />
            </Link>
          </li>

          <li>
            <Link to="/koshthi">
              <img src={koshthi} alt="Koshthi" />
            </Link>
          </li>

          <li>
            <Link to="/drugs">
              <img src={drugs} alt="Drugs" />
            </Link>
          </li>

        </ul>
      </div>

    </div>
  );
}
