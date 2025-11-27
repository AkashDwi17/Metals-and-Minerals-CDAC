import "./Introduction.css";
import IntroPage from "../../images/newassets/Introduction1.jpg";
import EnterButton from "../../images/newassets/introduction-enter.jpg";

export const Introduction = () => {
  return (
    <div
      className="intro-image"
      style={{ backgroundImage: `url(${IntroPage})` }}
    >
      <button className="intro-enter" action="">
        <img src={EnterButton} alt="enterbutton" width={100} height={100}/>
      </button>
    </div>
  );
};
