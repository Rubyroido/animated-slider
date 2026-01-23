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

  const revolverRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);
  const isInitialRender = useRef(true);

  useEffect(() => {
    setData(mockData);
  }, []);

  useLayoutEffect(() => {
    if (data.length === 0) return;

    const items = itemsRef.current;
    const step = 1 / data.length;

    if (isInitialRender.current) {
      items.forEach((item, i) => {
        gsap.set(item, {
          motionPath: {
            path: "#circlePath",
            align: "#circlePath",
            alignOrigin: [0.5, 0.5],
            start: i * step,
          },
        });
      });
      isInitialRender.current = false;
    }

    items.forEach((item, i) => {
      const rotationOffset = selectedPeriod * step;

      gsap.to(item, {
        duration: 0.8,
        ease: "power2.inOut",
        motionPath: {
          path: "#circlePath",
          start: i * step - (selectedPeriod - 1) * step,
          end: i * step - rotationOffset,
          align: "#circlePath",
          alignOrigin: [0.5, 0.5],
        },
      });
    });
  }, [selectedPeriod, data]);

  const handleNext = () =>
    setSelectedPeriod((prev) => Math.min(prev + 1, data.length - 1));
  const handlePrev = () => setSelectedPeriod((prev) => Math.max(prev - 1, 0));

  return (
    <section className="slider-section">
      <div className="slider-section__header">
        <span />
        <h2>Исторические даты</h2>
      </div>

      <div className="slider-section__main-block">
        <div className="slider-section__revolver" ref={revolverRef}>
          <svg>
            <path
              id="circlePath"
              d="M 265, 0 a 265,265 0 1,1 0,530 a 265,265 0 1,1 0,-530"
              fill="none"
            />
          </svg>
          {data?.map((item, index) => (
            <div
              key={index}
              className={`revolver__item ${selectedPeriod === index ? "active" : ""}`}
              ref={(el) => {
                if (el) itemsRef.current[index] = el;
              }}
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
      <span className="slider__background-circle" />
    </section>
  );
};

export default SliderSection;
