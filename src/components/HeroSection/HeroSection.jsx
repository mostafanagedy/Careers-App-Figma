import "./Hero.module.css";
import HeroImg from "../../assets/Card.png";

const Hero = () => {
  return (
    <div className="container mt-5  ">
      <div className="row align-items-center">
        <div className="col-md-6 ">
          <h3>The <span>#1</span>Job Board for Hiring or Find your next job in <span>Egypt</span></h3>
          <br />
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Accusamus natus laudantium nesciunt consequatur asperiores atque porro ex odit placeat deserunt.</p>
        </div>
        <div className="col-md-6">
          <img
            style={{
              width: "100%",
            }}
            src={HeroImg}
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
