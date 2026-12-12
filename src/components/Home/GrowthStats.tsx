
import "./homeSections.css";

const growthStats = [
  {
    number: "12",
    suffix: "+",
    description: "sales channel integrations",
  },
  {
    number: "42",
    suffix: "",
    description: "courier partners",
  },
  {
    prefix: "Upto ",
    number: "20",
    suffix: "%",
    description: "lower shipping cost",
  },
  {
    prefix: "Upto ",
    number: "45",
    suffix: "%",
    description: "lesser RTO losses",
  },
];

function GrowthStats() {
  return (
    <section className="Section gridBoxFeatures">
      <div className="growth-container">
        <div className="growth-content-wrapper">
          <h3 className="headingAboveText">
            All-in-one interface
          </h3>

          <h2 className="headingText">
            Ship
            <span className="blueOrangeGradient"> growth </span>
            in more ways than one
          </h2>

          <p className="growth-content">
            Whether it’s your website or a marketplace, process all your
            orders in one place and ship them efficiently with multiple
            courier partners
          </p>
        </div>

        <div className="fourBlocks counterNumber">
          {growthStats.map((stat) => (
            <div className="blocks" key={stat.description}>
              <h4>
                {stat.prefix}
                <span className="countDownNumber">
                  {stat.number}
                </span>
                {stat.suffix}
              </h4>

              <p>{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GrowthStats;
