import React, { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";
const App = () => {
  const [showContent, setshowContent] = useState(false);
  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 0,
      duration: 2,
      ease: "power4.easeInOut",
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          document.querySelector(".svg").remove();
          setshowContent(true);
          this.kill();
        }
      },
    });
  });

  useGSAP(() => {
    if (!showContent) return;

    gsap.to(".main", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: "-1",
      ease: "Expo.easeInOut",
    });

    gsap.to(".sky", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    gsap.to(".girl", {
      scale: 0.6,
      bottom: "-25%",
      x: "-50%",
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

     gsap.to(".text", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });


    gsap.to(".bg", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    const main = document.querySelector(".main");
    main?.addEventListener("mousemove", function (e) {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;

       gsap.to(".main .text", {
        x: `${xMove * 0.8}%`,
      });

      gsap.to(".sky", {
        x: xMove * 0.9,
      });

      gsap.to(".bg", {
        x: xMove * 1.7,
      });
    });
  }, [showContent]);
  return (
    <>
      <div className="svg flex items-center justify-center fixed top-0 left-0 z-[100] w-full h-screen overflow-hidden bg-[#000]">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>
      {showContent && (
        <div className="main w-full rotate-[-10deg] scale-[1.2] overflow-hidden">
          <div className="landing w-full overflow-hidden bg-black relative">
            <div className="navbar absolute top-0 left-0 z-[10] w-full py-10 px-10 ">
              <div className="logo flex gap-[5px]">
                <div className="lines flex flex-col gap-[5px]">
                  <div className="line w-10 h-[4px] bg-white"></div>
                  <div className="line w-8 h-[4px] bg-white"></div>
                  <div className="line w-5 h-[4px] bg-white"></div>
                </div>
                <h3 className="text-2xl text-white mt-[-11px]">Rockstar</h3>
              </div>
            </div>
            <div className="relative imagesdiv  w-full h-screen overflow-hidden">
              <img
                className="sky scale-[1.5] rotate-[-20deg] absolute left-0 top-0 w-full h-full object-cover"
                src="./sky.png"
                alt=""
              />
              <img
                className="bg scale-[1.8] absolute rotate-[-3deg] left-0 top-0 w-full h-full object-cover"
                src="./bg.png"
                alt=""
              />
              <div className="text scale-[1.4] rotate-[-10deg] absolute flex flex-col gap-3 text-white top-20 left-[50%] -translate-x-1/2">
                <h1 className="text-[7rem] leading-none -ml-12  ">grand</h1>
                <h1 className="text-[7rem] leading-none ml-20">theft</h1>
                <h1 className="text-[7rem] leading-none -ml-12">auto</h1>
              </div>
              <img className="logo h-50" src="./logo18.png" alt="" />
             <div className="w-screen h-screen overflow-hidden relative">
  <img
    className="girl absolute bottom-[-100%] left-1/2 -translate-x-1/2 scale-[1.5] rotate-[-15deg]"
    src="./girlbg.png"
    alt=""
  />
</div>

            </div>

            <div className="btmbar text-white w-full py-10 px-18  absolute bottom-0 left-0 bg-gradient-to-t from-black to-transparent">
              <div className="flex gap-4 items-center">
                <i className="text-3xl ri-arrow-down-line"></i>
                <h3 className="text-xl font-[Helvetica_Now_Display]">
                  Scroll down
                </h3>
              </div>
              <img
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[40px]"
                src="./ps5.png"
                alt=""
              />
            </div>
          </div>
          <div className="w-full h-screen flex items-center justify-center bg-black">
            <div className="cntnr w-full h-[80%] flex text-white">
              <div className="limg w-1/2 relative h-full">
                <img
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[0.7]"
                  src="./imag.png"
                  alt=""
                />
              </div>
              <div className="rg w-[30%] py-20">
                <h1 className="text-5xl">Still Running,</h1>
                <h1 className="text-5xl">Not Hunting</h1>
                <p className="font-[Helvetica_Now_Display] mt-10 text-sm">
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  Fugit, quo perspiciatis dolorum, deleniti nam quasi tenetur
                  provident impedit alias est recusandae quod explicabo.
                </p>
                <p className="font-[Helvetica_Now_Display] mt-3 text-sm">
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quod
                  deserunt sunt nobis fugiat accusantium laboriosam quas
                  reprehenderit culpa dolor facilis iusto minus veniam
                  cupiditate, deleniti saepe alias odit, recusandae dolore?
                  Natus cupiditate repellendus est esse?
                </p>
                <p className="font-[Helvetica_Now_Display] mt-10 text-sm">
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quod
                  deserunt sunt nobis fugiat accusantium laboriosam quas
                  reprehenderit culpa dolor facilis iusto minus veniam
                  cupiditate, deleniti saepe alias odit, recusandae dolore?
                  Natus cupiditate repellendus est esse?
                </p>
                <a href="https://www.rockstargames.com/VI">
                  <button className="bg-yellow-500 py-7 px-10 text-xl text-black mt-10 cursor-pointer">
                    Download Now
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
