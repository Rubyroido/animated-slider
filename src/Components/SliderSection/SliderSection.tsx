import "./index.scss";

const SliderSection = () => {
  return (
    <section className="slider-section">
      <div className="slider-section__header">
        <span />
        <h2>Исторические даты</h2>
      </div>

      <span className="slider__background-line slider__background-line_vertical" />
      <span className="slider__background-line slider__background-line_horizontal" />
    </section>
  );
};

export default SliderSection;
