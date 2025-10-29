"use client";
import { useState } from "react";
import Image from "next/image";

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What is forex trading?",
      answer:
        "Forex trading, also known as foreign exchange trading or FX trading, is the process of buying and selling currency pairs to profit from fluctuations in exchange rates. It’s the largest financial market in the world.",
    },
    {
      question: "How do I start trading on this platform?",
      answer:
        "Forex trading, also known as foreign exchange trading or FX trading, is the process of buying and selling currency pairs to profit from fluctuations in exchange rates. It’s the largest financial market in the world.",
    },
    {
      question: "What are spreads and how do they affect my trading?",
      answer:
        "Forex trading, also known as foreign exchange trading or FX trading, is the process of buying and selling currency pairs to profit from fluctuations in exchange rates. It’s the largest financial market in the world.",
    },
    {
      question: "Is customer support available 24/7?",
      answer:
        "Forex trading, also known as foreign exchange trading or FX trading, is the process of buying and selling currency pairs to profit from fluctuations in exchange rates. It’s the largest financial market in the world.",
    },
  ];

  return (
    <section className="sm:pb-[115px] pb-[70px]">
      <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
        <div className="relative bg-[#ECF2FB] dark:bg-black rounded-[20px] pt-[60px] sm:pr-20 pr-7 pb-[70px] sm:pl-20 pl-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            <div className="sm:mb-0 mb-10 md:col-span-5">
              <h2 className="relative capitalize sm:text-[50px] text-4xl leading-11 sm:leading-[63px] text-title-color font-semibold dark:text-white mb-5">
                read FAQ&apos;s
              </h2>
              <p className="md:max-w-[440px] max-w-full mb-[60px]">
                We provide a secure, transparent, and intuitive platform that
                empowers traders of all levels to make informed decisions in
                real-time seeking opportunities.
              </p>
              <figure className="relative max-w-[431px] animate-float-y">
                <Image
                  src="/assets/images/resource/faq-1.png"
                  className="w-full"
                  alt="Image"
                  width={165}
                  height={175}
                  priority
                />
              </figure>
            </div>

            <div className="relative pr-0 md:col-span-7">
              <ul className="accordion-box md:ml-13 ml-0">
                {faqs.map((item, i) => (
                  <li
                    key={i}
                    className={`accordion border-b border-[#D1D7DD] ${
                      activeIndex === i ? "active-block pl-5" : ""
                    }`}
                  >
                    <div
                      className={`acc-btn pt-7 pb-7 cursor-pointer ${
                        activeIndex === i ? "active pb-4.5" : ""
                      }`}
                      onClick={() => toggleAccordion(i)}
                    >
                      <h3 className="text-[22px] leading-[26px] text-title-color dark:text-white capitalize">
                        {item.question}
                      </h3>
                    </div>

                    <div
                      className={`acc-content ${
                        activeIndex === i ? "current block" : "hidden"
                      }`}
                    >
                      <div className="text pb-10">
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
