import './Home.css';
import heroImg from '../public/16920646_5808842.mp4';

function Home() {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1><span className="hero__title-main">MENTAL</span> <span className="hero__title-sub">HEALTH</span></h1>
        <p className="hero__desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.</p>
        <button className="hero__btn">MORE INFO</button>
      </div>
      <div className="hero__graphic">
        <video src={heroImg} autoPlay loop muted alt="Mental Health Illustration" />
      </div>
    </section>
  );
}

export default Home;
