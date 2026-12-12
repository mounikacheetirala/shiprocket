import "./homeSections.css";

const blogs = [
  {
    title: "Dropshipping Legal Requirements in India to Follow [2026]",
    category: "eCommerce Shipping",
    readTime: "7 min read",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/05/Dropshipping-Legal-Requirement-768x402.webp",
    link: "https://www.shiprocket.in/blog/dropshipping-legal-requirements/",
  },
  {
    title: "Mobile Marketing for eCommerce: Trends, Strategies & Tips",
    category: "eCommerce Shipping",
    readTime: "6 min read",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/09/9th-Sep-SRpsd-2-768x432.jpg",
    link: "https://www.shiprocket.in/blog/mobile-marketing-for-ecommerce-how-to-capture-more-traffic/",
  },
  {
    title: "Dropshipping Legal Requirements in India to Follow [2026]",
    category: "eCommerce Shipping",
    readTime: "7 min read",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/05/Dropshipping-Legal-Requirement-768x402.webp",
    link: "https://www.shiprocket.in/blog/dropshipping-legal-requirements/",
  },
  {
    title: "Mobile Marketing for eCommerce: Trends, Strategies & Tips",
    category: "eCommerce Shipping",
    readTime: "6 min read",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/09/9th-Sep-SRpsd-2-768x432.jpg",
    link: "https://www.shiprocket.in/blog/mobile-marketing-for-ecommerce-how-to-capture-more-traffic/",
  },
];

function BlogSection() {
  return (
    <section className="sr-blog-section">
      <div className="sr-container">
        <div className="sr-section-heading">
          <h2>
            Latest from the <span className="sr-gradient-text">blog</span>
          </h2>
        </div>

        <div className="sr-blog-grid">
          {blogs.map((blog) => (
            <article className="sr-blog-card" key={blog.title}>
              <a href={blog.link} target="_blank" rel="noreferrer">
                <img src={blog.image} alt={blog.title} loading="lazy" />
              </a>

              <div className="sr-blog-info">
                <div className="sr-blog-meta">
                  <span>{blog.category}</span>
                  <span>{blog.readTime}</span>
                </div>

                <h3>{blog.title}</h3>

                <a href={blog.link} target="_blank" rel="noreferrer">
                  Explore Article ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="sr-blog-more">
          <a href="/resources/blog">View all blogs ↗</a>
        </div>
      </div>
    </section>
  );
}

export default BlogSection;