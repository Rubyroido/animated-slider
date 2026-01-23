import "./index.scss";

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
  return (
    <section className="slider-section">
      <div className="slider-section__header">
        <span />
        <h2>Исторические даты</h2>
      </div>

      <div className="slider-section__main-block">
        <div className="slider-section__revolver"></div>
        <div className="slider-section__years"></div>
        <div className="slider-section__controls-block">
          <span></span>
          <div className="slider-section__buttons">
            <button className="slider-section__button slider-section__button_prev" />
            <button className="slider-section__button slider-section__button_next" />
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
