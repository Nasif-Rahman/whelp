'use client';


import { useEffect, useRef, useLayoutEffect  } from 'react';
import gsap from 'gsap';

import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(SplitText);



gsap.registerPlugin(ScrollTrigger);

const HeroPage = () => {

  const textRef = useRef(null);
  const buttonRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    // Animation for text elements
    gsap.from(textRef.current, {
      opacity: 0,
      y: -250,
      duration: 2,
      ease: 'power2.out',
    });

    // Animation for buttons
    gsap.from(buttonRef.current, {
      opacity: 0,
      y: 150,
      duration: 1,
      delay: 0, // Delay to make the buttons appear after text animation
      ease: 'power2.out',
    });

    // Animation for image
    gsap.from(imageRef.current, {
      opacity: 0,
      y: 250,
      duration: 3,
      delay: 0,
      ease: 'power2.out',
    });
  }, []);


  const itemRefs = useRef([]);
  // GSAP animation effect
  useEffect(() => {
    itemRefs.current.forEach((el, index) => {
      if (!el) return;

      gsap.fromTo(
        el,
        {
          autoAlpha: 0,
          y: 50,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 100%',
            toggleActions: 'play none none none',
          },
          delay: index * 0.1, // Delay between each item
        }
      );
    });
  }, []);


  

    return (
        <div id="Home" ref={buttonRef} className='relative pb-[36px] sm:pb-[40px] md:pb-[48px] lg:pb-[64px] xl:pb-[96px] 2xl:pb-[113px] px-6 container mx-auto sm:px-0 z-[5]'>
          <div className='relative z-[2] '>
            <div className='pt-[5px] sm:pt-[10px] md:pt-[10px] lg:pt-[20px] xl:pt-[30px]sm:pb-0 pb-[50px] container mx-auto px-[24px] sm:px-0 w-full'>
                <div  className='flex items-center justify-between sm:flex-row flex-col'>
                  <div className="Frame14 flex flex-col justify-center sm:justify-start items-center sm:items-starts w-full col-span-1 sm:col-span-9">
                      <div  className='inline-flex flex-col w-full mt-[12px] sm:mt-[13px] md:mt-[14px] lg:mt-[15px] xl:mt-[16px] 2xl:mt-[20px]'>
                          <div  className="Frame13 self-stretch flex flex-col justify-center sm:justify-start items-center sm:items-start gap-[14px]  sm:gap-[16px] xl:gap-[24px]">
                              <h1 ref={textRef} className=" text-center sm:text-start text-[28px] sm:text-[36px] md:text-[40px] lg:text-[48px] xl:text-[64px] 2xl:text-[76px] items-center justify-start relative lg:flex-row flex-col">
                              Your money, <br/> working harder.
                            
                              </h1>
                          </div>
                      </div>
                  </div>
                  
                </div>
               <div className="grid md:grid-cols-2 col-reverse  items-end">
                  <div className=' items-center justify-start gap-5 col-span-1 sm:flex hidden'>
                  

                 
                  </div>
                  <div ref={imageRef} className='flex flex-col items-end ' >
                    <div data-speed="2" className=" flex  p-[32px] w-full 2xl:w-6/8 relative group transition-transform duration-300 ease-in-out hover:scale-102 z-50 col-span-1">
                      

                      <div className="">
                        <div className="">
                        
                          <div className="  whitespace-normal text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px] xl:text-[20px] 2xl:text-[24px]">
                            <p className="whitespace-normal">
                              Let your users earn more securely through USD-backed paraUSD. Integrate high yield capabilities into your product with one simple API.
                            </p>
                          </div>
                          {/* Button */}
                          <div className="mt-6 flex justify-center">
                            <button className="getstarted w-full py-[11px] sm:py-[12px] md:py-[13px] lg:py-[14px] xl:py-[15px] 2xl:py-[16px] pr-[11px] sm:pr-[12px] md:pr-[13px] lg:pr-[14px] xl:pr-[15px] 2xl:pr-[16px] pl-[14px] sm:pl-[15px] md:pl-[16px] lg:pl-[20px] xl:pl-[24px] 2xl:pl-[32px]">
                              <span className='getstratxt text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] xl:text-[16px] 2xl:text-[20px]'>Get Started</span>
                              
                            </button>
                            <button className='learnmore Link-manu-bar cursor-pointer font-medium px-[11px] sm:px-[12px] md:px-[13px] lg:px-[14px] xl:px-[15px] 2xl:px-[17px] py-[4px] lg:py-[8px] flex items-center gap-1.5'>Learn more
                        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="12" viewBox="0 0 13 12" fill="none">
                          <path d="M4.91992 1.5H11.4199V8H10.4199V3.207L3.27392 10.354L2.56592 9.646L9.71292 2.5H4.91992V1.5Z" fill="#666666"/>
                        </svg>
                      </button>

                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className='flex items-center justify-start gap-5 col-span-1 sm:hidden'>
                  <h1 className="scrolldown">
                    Scroll <br /> Down
                  </h1>

                  


                  </div>
                </div>

            </div>
          </div>
        </div>
    );
};

export default HeroPage;