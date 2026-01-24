import "./index.scss";
import { useEffect, useState, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

import { IDataItem } from "./types/IDataItem";

gsap.registerPlugin(MotionPathPlugin);

const mockData = [
  {
    name: "Кино",
    startYear: 1987,
    endYear: 1991,
    factList: [
      {
        year: 1987,
        fact: "",
      },
      {
        year: 1988,
        fact: "",
      },
      {
        year: 1989,
        fact: "",
      },
      {
        year: 1990,
        fact: "",
      },
      {
        year: 1991,
        fact: "",
      },
    ],
  },
  {
    name: "Литература",
    startYear: 1992,
    endYear: 1997,
    factList: [
      {
        year: 1992,
        fact: "",
      },
      {
        year: 1994,
        fact: "",
      },
      {
        year: 1995,
        fact: "",
      },
      {
        year: 1997,
        fact: "",
      },
    ],
  },
  {
    name: "",
    startYear: 1999,
    endYear: 2004,
    factList: [
      {
        year: 1999,
        fact: "",
      },
      {
        year: 2000,
        fact: "",
      },
      {
        year: 2002,
        fact: "",
      },
      {
        year: 2003,
        fact: "",
      },
    ],
  },
  {
    name: "Наука",
    startYear: 2015,
    endYear: 2022,
    factList: [
      {
        year: 2015,
        fact: "",
      },
      {
        year: 2016,
        fact: "",
      },
      {
        year: 2017,
        fact: "",
      },
      {
        year: 2018,
        fact: "",
      },
    ],
  },
];

const SliderSection = () => {
  const [data, setData] = useState<IDataItem[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState<number>(0);

  const itemsRef = useRef<HTMLDivElement[]>([]);
  const isInitialRender = useRef(true);
  const prevPeriodRef = useRef(selectedPeriod);

  useEffect(() => {
    setData(mockData);
  }, []);

  useLayoutEffect(() => {
    if (data.length === 0) return;

    const items = itemsRef.current;
    const step = 1 / data.length;
    const animationDuration = isInitialRender.current ? 0 : 0.8;

    items.forEach((item, i) => {
      const endPos = i * step - selectedPeriod * step;
      const startPos = i * step - prevPeriodRef.current * step;

      gsap.to(item, {
        duration: animationDuration,
        ease: "power2.inOut",
        motionPath: {
          path: "#circlePath",
          start: startPos,
          end: endPos,
          align: "#circlePath",
          alignOrigin: [0.5, 0.5],
        },
      });
    });

    prevPeriodRef.current = selectedPeriod;
    isInitialRender.current = false;
  }, [selectedPeriod, data]);

  const handleNext = () => {
    setSelectedPeriod((prev) => prev + 1);
  };
  const handlePrev = () => {
    setSelectedPeriod((prev) => prev - 1);
  };

  return (
    <section className="slider-section">
      <div className="slider-section__header">
        <span />
        <h2>Исторические даты</h2>
      </div>

      <div className="slider-section__main-block">
        <div className="slider-section__revolver">
          <svg>
            <path
              id="circlePath"
              d="M 265, 0 a 265,265 0 1,1 0,530 a 265,265 0 1,1 0,-530"
              fill="none"
              transform="rotate(25, 265, 265)"
            />
          </svg>
          {data?.map((item, index) => (
            <div
              key={index}
              className={`revolver__item ${selectedPeriod === index ? "active" : ""}`}
              ref={(el) => {
                if (el) itemsRef.current[index] = el;
              }}
              onClick={() => setSelectedPeriod(index)}
            >
              <div className="revolver__dot">{index + 1}</div>
              {selectedPeriod === index && (
                <span className="revolver__label">{item.name}</span>
              )}
            </div>
          ))}
        </div>
        <div className="slider-section__years">
          <p className="slider-section__start">
            {data[selectedPeriod]?.startYear}
          </p>
          <p className="slider-section__end">{data[selectedPeriod]?.endYear}</p>
        </div>
        <div className="slider-section__controls-block">
          <span>
            0{selectedPeriod + 1}/0{data?.length}
          </span>
          <div className="slider-section__buttons">
            <button
              className="slider-section__button slider-section__button_prev"
              disabled={selectedPeriod === 0}
              onClick={handlePrev}
            />
            <button
              className="slider-section__button slider-section__button_next"
              disabled={selectedPeriod === data.length - 1}
              onClick={handleNext}
            />
          </div>
        </div>
      </div>

      <span className="slider__background-line slider__background-line_vertical" />
      <span className="slider__background-line slider__background-line_horizontal" />
    </section>
  );
};

export default SliderSection;
