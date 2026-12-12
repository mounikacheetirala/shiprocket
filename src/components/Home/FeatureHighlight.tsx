import { Link } from "react-router-dom";

type FeatureHighlightProps = {
  title: string;
  description: string;
  image: string;
  background: string;
  link: string;
  linkText?: string;
  reverse?: boolean;
};

function FeatureHighlight({
  title,
  description,
  image,
  background,
  link,
  linkText = "Know more",
  reverse = false,
}: FeatureHighlightProps) {
  return (
    <section
      className={`sr-feature-highlight ${reverse ? "reverse" : ""}`}
      style={{ backgroundColor: background }}
    >
      <div className="sr-container sr-feature-content">
        <div className="sr-feature-text">
          <h3>{title}</h3>
          <p>{description}</p>

          <Link to={link} className="sr-text-link">
            {linkText} <span>↗</span>
          </Link>
        </div>

        <div className="sr-feature-image">
          <img src={image} alt={title} loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export default FeatureHighlight;