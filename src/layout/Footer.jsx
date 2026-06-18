import PoxLogo from "../assets/NavLogo.svg";
import { Link } from "react-router-dom";
import Instagram from "../assets/Instagram.svg";
import Twitter from "../assets/Twitter.svg";
import Medium from "../assets/Medium.svg";
import Telegram from "../assets/Telegram.svg";
import Whitepaper from "../../public/Whitepaper.pdf";
import External from "../assets/External.png";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#151515] text-white py-12 px-6 lg:px-16 xl:px-28 2xl:px-52">
      <div className="flex flex-col lg:flex-row justify-between gap-10">
        {/* Left Section */}
        <div className="lg:w-[45%]">
          <Link to="/">
            <img src={PoxLogo} alt="PoxScan Logo" className="w-36 mb-5" />
          </Link>
          <p className="text-base mb-4 text-gray-400">
            The Best Blockchain Explorer of POX
          </p>
          {/* Social Media Icons */}
          <div className="flex items-center space-x-5 my-6">
            {[{ img: Twitter, link: "https://x.com/PolluxChain" },
              { img: Telegram, link: "https://t.me/polluxchainDAO" },
              { img: Instagram, link: "https://www.instagram.com/polluxchainofficial/" },
              { img: Medium, link: "https://medium.com/@PolluxDao" },
              { img: External, link: "https://polink.org/" }
            ].map(({ img, link }, index) => (
              <Link key={index} to={link} target="_blank">
                <img
                  src={img}
                  alt="Social Media Icon"
                  className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform duration-200"
                />
              </Link>
            ))}
          </div>
          <p className="text-sm mt-6 text-gray-500">Copyright© 2021-2025 poxscan.io</p>
        </div>

        {/* Right Section */}
        <div className="lg:w-[50%] flex flex-wrap items-start justify-between gap-6">

		  {[{ title: "About us", links: [{ text: "Terms & Conditions", path: "/terms-of-service" }, { text: "Privacy Policy", path: "/privacy-policy" }, { text: "Download Polink", path: "https://polink.org/" }] },
            { title: "Support", links: [{ text: "API", path: "https://poxscan.apidog.io/" }, { text: "Advertise", path: "#" }, { text: "Contact Us", path: "/support" }] },
            { title: "Resources", links: [{ text: "POX ETF", path: "#" }, { text: "POX Architecture", path: "#" }, { text: "POX Whitepaper", path:Whitepaper }, { 
      text: "Node Setup Guide", 
      path: "https://github.com/PolluxCoin2-0/SR_Node_Setup" 
    }] }
          ].map(({ title, links }, index) => (
            <div key={index}>
              <p className="font-semibold text-lg mb-8">{title}</p>
              {links.map(({ text, path }, i) => (
                <Link key={i} to={path}   target={"_blank"}  className="block text-gray-400 hover:text-white transition my-2">
                  {text}
                </Link>
              ))}
            </div>
          ))}

          {/* Scroll to Top Button */}
          <div className="mt-6 lg:mt-0 flex justify-center cursor-pointer" onClick={scrollToTop}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-8 h-8 text-white hover:text-gray-400 transition"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"
              />
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;