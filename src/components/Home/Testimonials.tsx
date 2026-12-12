
import { useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import "./homeSections.css";

const testimonials = [
  {
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/testi-icons-1.png",
    title: "How Car 101 Is Scaling Their Business Using Shiprocket",
    video: "https://www.youtube.com/watch?v=sMKsLR-m7PA",
    videoId: "sMKsLR-m7PA",
    alt: "Car 101",
  },
  {
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Image-458.png",
    title: "Growth Journey Of Little Rituals With Shiprocket",
    video: "https://www.youtube.com/watch?v=cCCu6UnSdLM",
    videoId: "cCCu6UnSdLM",
    alt: "Little Rituals",
  },
  {
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Image-457.png",
    title: "Shiprocket In Conversation With Rimpi Juneja, Founder, Fuaark",
    video: "https://www.youtube.com/watch?v=FCkPe6Vz9dg",
    videoId: "FCkPe6Vz9dg",
    alt: "Fuaark",
  },
  {
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/arata_logo_website.png",
    title: "How Arata Simplified Their Post Purchase Process Using Shiprocket",
    video: "https://www.youtube.com/watch?v=D0TE27ixCKo",
    videoId: "D0TE27ixCKo",
    alt: "Arata",
  },
  {
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Image-456.png",
    title:
      "Shiprocket, In Conversation With Desiree Pereira, Co-Founder – Disguise Cosmetics",
    video: "https://www.youtube.com/watch?v=UoNFXqiCeWs",
    videoId: "UoNFXqiCeWs",
    alt: "Disguise Cosmetics",
  },
];

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeTestimonial = testimonials[activeIndex];

  const previousSlide = () => {
    setActiveIndex((current) =>
      current === 0 ? testimonials.length - 1 : current - 1
    );
  };

  const nextSlide = () => {
    setActiveIndex((current) =>
      current === testimonials.length - 1 ? 0 : current + 1
    );
  };

  return (
    <section className="Section tabTestimonial">
      <div className="testimonial-container">
        {/* Heading */}
        <div className="testimonial-heading">
          <h2>
            What our customers are
            <span className="blueOrangeGradient"> saying </span>
          </h2>

          <p>
            Take a sneak peek into how your fellow brands are shipping
            their dream with us
          </p>
        </div>

        {/* Main testimonial slider */}
        <div className="testimonialWithNav">
          <div className="testimonialSliderwrapper">
            <div className="testimonialSlider" key={activeIndex}>
              <div className="testimonial-card-content">
                <img
                  src={activeTestimonial.logo}
                  alt={activeTestimonial.alt}
                  className="testimonial-main-logo"
                />

                <h3>{activeTestimonial.title}</h3>
              </div>

              <div
                className="testimonial-video"
                style={{
                  backgroundImage: `url(https://img.youtube.com/vi/${activeTestimonial.videoId}/hqdefault.jpg)`,
                }}
              >
                <a
                  href={activeTestimonial.video}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="testimonial-play-button"
                  aria-label={`Watch ${activeTestimonial.alt} testimonial`}
                >
                  <Play size={30} fill="currentColor" />
                </a>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="testimonial-navigation">
            <button
              className="testimonial-arrow"
              onClick={previousSlide}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="sliderNav">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.alt}
                  className={`sliderNavItem ${
                    activeIndex === index ? "active" : ""
                  }`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show ${testimonial.alt} testimonial`}
                  aria-pressed={activeIndex === index}
                >
                  <img
                    src={testimonial.logo}
                    alt={testimonial.alt}
                  />
                </button>
              ))}
            </div>

            <button
              className="testimonial-arrow"
              onClick={nextSlide}
              aria-label="Next testimonial"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
