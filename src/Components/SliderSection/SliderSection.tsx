import "./index.scss";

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
