import { socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="flex flex-col justify-center md:items-start items-center">
          <a href="/">Visit my blog</a>
        </div>

        <div className="socials">
          {socialImgs.map(({ name, imgPath }) => (
            <a href="/" key={name} className="icon" target="_blank">
              <img src={imgPath} alt={name} />
            </a>
          ))}
        </div>

        <div className="flex flex-col justify-center ">
          <p className="text-center md:text-end">
            ₢ {new Date().getFullYear()} All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
