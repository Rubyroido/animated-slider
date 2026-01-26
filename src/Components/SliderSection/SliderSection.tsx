import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/scrollbar";
import "./index.scss";
import { useEffect, useState, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar } from "swiper/modules";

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
        fact: "На экраны вышел фильм «Последний император» Бернардо Бертолуччи, получивший 9 премий «Оскар».",
      },
      {
        year: 1988,
        fact: "Состоялась премьера культового боевика «Крепкий орешек» с Брюсом Уиллисом, перевернувшего жанр экшена.",
      },
      {
        year: 1989,
        fact: "Вышел анимационный фильм «Русалочка», положивший начало эпохе «Ренессанса Disney».",
      },
      {
        year: 1990,
        fact: "Релиз фильма «Привидение» с Патриком Суэйзи, ставший самым кассовым фильмом года в мировом прокате.",
      },
      {
        year: 1991,
        fact: "Премьера «Терминатора 2», совершившего революцию в области компьютерных спецэффектов в кино.",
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
        fact: "Донна Тартт опубликовала свой дебютный роман «Тайная история», ставший бестселлером и классикой жанра.",
      },
      {
        year: 1994,
        fact: "Харуки Мураками выпустил первую часть масштабного романа «Хроники Заводной Птицы».",
      },
      {
        year: 1995,
        fact: "Нобелевскую премию по литературе получил ирландский поэт Шеймас Хини за красоту и глубину слога.",
      },
      {
        year: 1997,
        fact: "В Великобритании вышла первая книга о Гарри Поттере, изменившая мир современной детской литературы.",
      },
    ],
  },
  {
    name: "Технологии",
    startYear: 1999,
    endYear: 2004,
    factList: [
      {
        year: 1999,
        fact: "Появился сервис Napster, навсегда изменивший способ обмена музыкой и потребления цифрового контента.",
      },
      {
        year: 2000,
        fact: "Мир благополучно преодолел «Проблему 2000 года», которая грозила массовыми сбоями компьютерных систем.",
      },
      {
        year: 2002,
        fact: "Запуск сервиса Xbox Live заложил основы современных онлайн-сервисов для игровых консолей.",
      },
      {
        year: 2003,
        fact: "Успешно завершен проект «Геном человека», открывший новые горизонты в медицине и биологии.",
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
        fact: "Впервые были обнаружены гравитационные волны, что подтвердило предсказания Общей теории относительности Эйнштейна.",
      },
      {
        year: 2016,
        fact: "Ученые открыли планету Проксима Центавра b — ближайшую к Солнечной системе потенциально обитаемую планету.",
      },
      {
        year: 2017,
        fact: "Впервые в истории успешно проведено редактирование генома человеческого эмбриона в США.",
      },
      {
        year: 2018,
        fact: "Миссия InSight успешно приземлилась на Марсе для изучения внутреннего строения и сейсмической активности планеты.",
      },
    ],
  },
];

const SliderSection = () => {
  const [data, setData] = useState<IDataItem[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState<number>(0);
  const [activeFacts, setActiveFacts] = useState(data[0]?.factList || []);

  const isInitialRender = useRef(true);
  const prevPeriodRef = useRef(selectedPeriod);

  const itemsRef = useRef<HTMLDivElement[]>([]);
  const startYearRef = useRef<HTMLParagraphElement>(null);
  const endYearRef = useRef<HTMLParagraphElement>(null);
  const swiperWrapperRef = useRef<HTMLParagraphElement>(null);

  const animateYears = (
    prevIndex: number,
    nextIndex: number,
    duration: number,
  ) => {
    const prevData = data[prevIndex];
    const nextData = data[nextIndex];
    if (!prevData || !nextData) return;

    const values = { start: prevData.startYear, end: prevData.endYear };

    gsap.to(values, {
      start: nextData.startYear,
      end: nextData.endYear,
      duration,
      ease: "power2.inOut",
      onUpdate: () => {
        if (startYearRef.current)
          startYearRef.current.textContent = Math.round(
            values.start,
          ).toString();
        if (endYearRef.current)
          endYearRef.current.textContent = Math.round(values.end).toString();
      },
    });
  };

  const animateRevolver = (
    prevIndex: number,
    nextIndex: number,
    duration: number,
  ) => {
    const step = 1 / data.length;
    itemsRef.current.forEach((item, i) => {
      gsap.to(item, {
        duration,
        ease: "power2.inOut",
        motionPath: {
          path: "#circlePath",
          start: i * step - prevIndex * step,
          end: i * step - nextIndex * step,
          align: "#circlePath",
          alignOrigin: [0.5, 0.5],
        },
      });
    });
  };

  const animateLabel = (duration: number) => {
    gsap.set(".revolver__label", { opacity: 0, visibility: "hidden" });

    gsap.to(`.revolver__item.active .revolver__label`, {
      opacity: 1,
      visibility: "visible",
      duration: 0.4,
      delay: duration / 2,
      ease: "power2.out",
    });
  };

  const animateSwiperFadeAway = (duration: number) => {
    gsap.to(swiperWrapperRef.current, {
      opacity: 0,
      duration,
    });
  };

  const animateSwiperAppear = (duration: number) => {
    gsap.to(swiperWrapperRef.current, {
      opacity: 1,
      duration,
    });
  };

  const handleNext = () => {
    setSelectedPeriod((prev) => prev + 1);
  };
  const handlePrev = () => {
    setSelectedPeriod((prev) => prev - 1);
  };

  useEffect(() => {
    setData(mockData);
  }, []);

  useLayoutEffect(() => {
    if (data.length === 0) return;

    const duration = isInitialRender.current ? 0 : 1;
    const prev = prevPeriodRef.current;

    if (!isInitialRender.current) {
      animateYears(prev, selectedPeriod, duration);
      animateRevolver(prev, selectedPeriod, duration);
      animateLabel(duration);

      animateSwiperFadeAway(duration / 2);

      const timeout = setTimeout(() => {
        setActiveFacts(data[selectedPeriod].factList);

        animateSwiperAppear(duration / 2);
      }, 400);

      prevPeriodRef.current = selectedPeriod;
      isInitialRender.current = false;

      return () => clearTimeout(timeout);
    } else {
      animateRevolver(selectedPeriod, selectedPeriod, 0);
      isInitialRender.current = false;
      setActiveFacts(data[selectedPeriod].factList);
    }
  }, [selectedPeriod, data]);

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
          <p className="slider-section__start" ref={startYearRef}>
            {data[selectedPeriod]?.startYear}
          </p>
          <p className="slider-section__end" ref={endYearRef}>
            {data[selectedPeriod]?.endYear}
          </p>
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

      <div className="swiper-container-wrapper" ref={swiperWrapperRef}>
        <div className="swiper__button swiper__button_prev custom-prev" />
        <Swiper
          modules={[Navigation, Pagination, Scrollbar]}
          slidesPerView={1.5}
          breakpoints={{
            768: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1200: {
              slidesPerView: 3,
              spaceBetween: 50,
            },
          }}
          spaceBetween={50}
          scrollbar={{ draggable: true }}
          navigation={{
            prevEl: ".custom-prev",
            nextEl: ".custom-next",
          }}
        >
          {activeFacts.map((item, index) => {
            return (
              <SwiperSlide key={index}>
                <div className="slider__info-block">
                  <h4>{item.year}</h4>
                  <p>{item.fact}</p>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
        <div className="swiper__button swiper__button_next custom-next" />
      </div>

      <div className="swiper__mobile-pagination">
        <div className="slider-section__controls-block_mobile">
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
        <div className="swiper__mobile-pages">
          {data?.map((item, index) => {
            return (
              <span
                key={index}
                className={`swiper__mobile-page ${selectedPeriod === index ? "active" : ""}`}
                onClick={() => setSelectedPeriod(index)}
              />
            );
          })}
        </div>
      </div>
      <span className="slider__background-line slider__background-line_vertical" />
      <span className="slider__background-line slider__background-line_horizontal" />
    </section>
  );
};

export default SliderSection;
