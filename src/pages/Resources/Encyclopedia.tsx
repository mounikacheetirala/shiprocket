import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./Encyclopedia.css";

interface EncyclopediaTermItem {
  title: string;
  excerpt: string;
  href: string;
}

const ENCYCLOPEDIA_TERMS: EncyclopediaTermItem[] = [
  {
    title: "Instant Delivery",
    excerpt:
      "Instant Delivery – The Backbone of Modern Quick Commerce. Instant Delivery, also known as Quick Delivery, refers to a specialised eCommerce and logistics model that aims to deliver goods wit [...]",
    href: "https://www.shiprocket.in/encyclopedia/instant-delivery/",
  },
  {
    title: "Zone",
    excerpt:
      "Zone - Division of Delivery Pin Codes. Zone in logistics refers to a defined geographical location that comprises of several other detailed localities. A zone is used in logistics to assign pa [...]",
    href: "https://www.shiprocket.in/encyclopedia/zone/",
  },
  {
    title: "Wear and Tear",
    excerpt:
      "Wear and Tear - Safe Shipping of eCommerce Goods. Wear and tear refers to damage incurred on the packages and goods. There can be many reasons for wear and tear of the package, but mostly it h [...]",
    href: "https://www.shiprocket.in/encyclopedia/wear-and-tear/",
  },
  {
    title: "Weight Discrepancy",
    excerpt:
      "Weight Discrepancy - Weight Disagreement Between Seller & Carrier. Weight discrepancy refers to an issue arising between a seller and the courier company for the attributed weight of the p [...]",
    href: "https://www.shiprocket.in/encyclopedia/weight-discrepancy/",
  },
  {
    title: "Warehousing",
    excerpt:
      "What Is Warehousing? Warehousing refers to the process of storing goods in the warehouse. Warehousing is the comprehensive set of activities involving the storage of inventory in a business. [...]",
    href: "https://www.shiprocket.in/encyclopedia/warehousing/",
  },
  {
    title: "Volumetric Weight",
    excerpt:
      "Volumetric Weight - Weight Measurement Technique for eCommerce Logistics. The volumetric weight of a package refers to the product of the package's length, breadth, and height divided by a cou [...]",
    href: "https://www.shiprocket.in/encyclopedia/volumetric-weight/",
  },
  {
    title: "Unified Tracking",
    excerpt:
      "Unified Tracking - Aggregated Tracking for Omnichannel eCommerce. Unified tracking refers to monitoring the transit status of all packages on a single platform. Regardless of the courier compa [...]",
    href: "https://www.shiprocket.in/encyclopedia/unified-tracking/",
  },
  {
    title: "Third-Party Logistics(3PL)",
    excerpt:
      "3PL Warehouse - Outsource Warehousing & Distribution Operations. Third party-logistics services are those outsourced services that help a business deliver their goods and manage other aspe [...]",
    href: "https://www.shiprocket.in/encyclopedia/3pl-third-party-logistics/",
  },
  {
    title: "What is SKU?",
    excerpt:
      "SKU - Product Codes for Order Management. SKU or Stock Keeping Unit refers to a unique code given to identify a particular type of product in the inventory. SKU is the abbreviation of stock [...]",
    href: "https://www.shiprocket.in/encyclopedia/sku/",
  },
  {
    title: "Shipping Insurance",
    excerpt:
      "Shipping Insurance - Key to Secure eCommerce Delivery. Shipping insurance refers to the coverage for the orders shipped via a courier company to recover any losses if the package is lost or da [...]",
    href: "https://www.shiprocket.in/encyclopedia/shipping-insurance/",
  },
  {
    title: "Shipping Label",
    excerpt:
      "Shipping Label - Essential Document Containing Shipping Details. The shipping label is the same as the label and refers to a document that mentions the address of the origin and destination al [...]",
    href: "https://www.shiprocket.in/encyclopedia/shipping-label/",
  },
  {
    title: "Reverse Logistics",
    excerpt:
      "Reverse Logistics - Organized Transportation of Return Orders. Reverse logistics refers to the process of sending the product from the customer's doorstep back to the seller's origin. Rever [...]",
    href: "https://www.shiprocket.in/encyclopedia/reverse-logistics/",
  },
  {
    title: "RTO",
    excerpt:
      "RTO - The Return of Goods to Original Pickup Address. RTO refers to Return to Origin. When the parcel is not delivered at the customer's doorstep due to any reason, it is marked as RTO and sen [...]",
    href: "https://www.shiprocket.in/encyclopedia/rto/",
  },
  {
    title: "Receiving",
    excerpt:
      "Receiving. Receiving refers to the acknowledgment that a package has been received by the carrier and will be processed. [...]",
    href: "https://www.shiprocket.in/encyclopedia/receiving/",
  },
  {
    title: "Quality Control",
    excerpt:
      "Quality Control - Ensuring Best Quality of Goods. Quality control refers to making sure that your products are in their best condition before they are packaged and delivered to the customer. [...]",
    href: "https://www.shiprocket.in/encyclopedia/quality-control/",
  },
  {
    title: "Passbook",
    excerpt:
      "Passbook - A Record of All eCommerce Transactions. Passbook is an account of all shipping transactions that a seller has performed on a platform. What are the Advantages Of Maint [...]",
    href: "https://www.shiprocket.in/encyclopedia/passbook/",
  },
  {
    title: "Post-Ship",
    excerpt:
      "Post-Ship - The Experience Post the Shipping of an eCommerce Order. Post-ship refers to the experience provided to the customer after the order has been delivered. This includes regular tracki [...]",
    href: "https://www.shiprocket.in/encyclopedia/post-ship/",
  },
  {
    title: "OMS (Order Management System)",
    excerpt:
      "OMS (Order Management System) - A Tool to Handle and Aggregate Incoming Orders. It s a tech backed paltform that helps in managing the customer orders seamlessly. It helps maintain a continuou [...]",
    href: "https://www.shiprocket.in/encyclopedia/oms-order-management-system/",
  },
  {
    title: "NDR",
    excerpt:
      "NDR - Non-Delivery Report for Simplified Management of Non-Delivery. Non-delivery rate refers to your orders that were not delivered to the customer's doorstep due to some reasons. NDR or n [...]",
    href: "https://www.shiprocket.in/encyclopedia/ndr/",
  },
  {
    title: "Logistics",
    excerpt:
      "Logistics - Organized Transportation of eCommerce Goods. Logistics refers to the flow of goods from one place to another using different means of transportation. Why Does Your eC [...]",
    href: "https://www.shiprocket.in/encyclopedia/logistics/",
  },
  {
    title: "LIFO (Last-in First-out)",
    excerpt:
      "LIFO (Last-in First-out) - Inventory Valuation Technique. It is an inventory management technique, where the inventory that is bought the last is shipped first to the customer. [...]",
    href: "https://www.shiprocket.in/encyclopedia/lifo-last-in-first-out/",
  },
  {
    title: "Label",
    excerpt:
      "Label - An Essential Logistics Document. A label is a piece of paper attached that is fixed to the parcel. It specifies the origin and destination of the parcel along with its contents. A l [...]",
    href: "https://www.shiprocket.in/encyclopedia/label/",
  },
  {
    title: "Last-Mile Delivery",
    excerpt:
      "Last-Mile Delivery - Shipping and Delivery Terminology. It refers to the delivery of goods from the transportation hub to the customer's doorstep. Last-Mile Delivery refers to the movement [...]",
    href: "https://www.shiprocket.in/encyclopedia/last-mile-delivery/",
  },
  {
    title: "Kitting",
    excerpt:
      "Kitting - Effective Order Processing Technique. Bundling multiple items into a single unit for the purpose of selling. Kitting is a term that is used in the context of warehousing. It refer [...]",
    href: "https://www.shiprocket.in/encyclopedia/kitting/",
  },
  {
    title: "Insurance",
    excerpt:
      "Insurance - Key to Secure eCommerce Transactions. Insurance guarantees protection from financial loss. In eCommerce, goods are insured to recover their loss if they are damaged during transpo [...]",
    href: "https://www.shiprocket.in/encyclopedia/insurance/",
  },
  {
    title: "Import/Import Duty",
    excerpt:
      "Import/Import Duty - International Shipping Terminology. Import refers to bringing a product from abroad into a country. Import Duty is applied to such products by the country's customs autho [...]",
    href: "https://www.shiprocket.in/encyclopedia/import-import-duty/",
  },
  {
    title: "Hyperlocal",
    excerpt:
      "Hyperlocal Delivery - Delivery Within a Short Radius. Hyperlocal refers to information that is focused around a defined area. It adresses the problems of the people in that particular area. In [...]",
    href: "https://www.shiprocket.in/encyclopedia/hyperlocal/",
  },
  {
    title: "GST",
    excerpt:
      "GST - Its Role in eCommerce. The Goods and Services Tax is an indirect tax levied in India for the supply of goods and services. GST is the acronym for Goods and Services tax. It is a compr [...]",
    href: "https://www.shiprocket.in/encyclopedia/gst/",
  },
  {
    title: "Fulfillment",
    excerpt:
      "Fulfillment - The Backbone of an eCommerce Business. Fulfillment refers to the entire process of delivering a product to the customers' doorsteps once you receive thier orders on your eCommerc [...]",
    href: "https://www.shiprocket.in/encyclopedia/fulfillment/",
  },
  {
    title: "First Mile Delivery",
    excerpt:
      "First Mile Delivery - Understanding the Basics of eCommerce Logistics. It is the first step in the logistics supply chain, where the order is picked by the courier company from the seller's do [...]",
    href: "https://www.shiprocket.in/encyclopedia/first-mile-delivery/",
  },
  {
    title: "Expedited Shipping",
    excerpt:
      "Expedited Shipping - Modes Of eCommerce Shipping. It refers to shipping a package on priority request of the customer. Expedited shipping refers to fast shipping. It is a process of shippi [...]",
    href: "https://www.shiprocket.in/encyclopedia/expedited-shipping/",
  },
  {
    title: "Door to Door",
    excerpt:
      "Door to Door - Delivery Techniques for Enhanced eCommerce Shopping Experience. The transport of the goods from the consigner to the consignee is known as the door to door service. Door to d [...]",
    href: "https://www.shiprocket.in/encyclopedia/door-to-door/",
  },
  {
    title: "De Minimis",
    excerpt:
      "De Minimis - International Shipping Terminology. De Minimis values are used in the context of international shipping. They are a valuation ceiling for imports below which no tax or duties are [...]",
    href: "https://www.shiprocket.in/encyclopedia/de-minimis/",
  },
  {
    title: "Dangerous Goods",
    excerpt:
      "Dangerous Goods - What You Must Not Ship. Certain goods are marked as dangerous goods when shipping because of the nature of the materials in the products. These products are prohibited from s [...]",
    href: "https://www.shiprocket.in/encyclopedia/dangerous-goods/",
  },
  {
    title: "Dimensional Weight",
    excerpt:
      "Dimensional Weight - Its Application in eCommerce Shipping. Dimensional weight, also known as Volumetric weight is the weight of the package based on which the courier company levies the shipp [...]",
    href: "https://www.shiprocket.in/encyclopedia/dimensional-weight/",
  },
  {
    title: "Cross-Dock",
    excerpt:
      "Cross-Dock – Understanding the Concept for eCommerce Fulfillment. It refers to a set of operations that take place in a warehouse. Cross-docking involves moving goods between different truck [...]",
    href: "https://www.shiprocket.in/encyclopedia/cross-dock/",
  },
  {
    title: "COD",
    excerpt:
      "COD - Cash on Delivery and its Importance. Cash on Delivery is the mode of payment where an agent of the courier company delivers an order to the customer and in return the collects the money [...]",
    href: "https://www.shiprocket.in/encyclopedia/cod/",
  },
  {
    title: "Courier Service",
    excerpt:
      "What is a Courier Service & How to Choose the Best One? Courier service is a rapid door to door service that picks your order and delivers it to the customers; doorstep for a small sum of [...]",
    href: "https://www.shiprocket.in/encyclopedia/courier-service/",
  },
  {
    title: "Bulk Shipping",
    excerpt:
      "Bulk Shipping - Relevance in eCommerce. Bulk shipping refers to shipping multiple orders or goods in large quantity. Sometimes when managing eCommerce shipments, orders have to be shipped i [...]",
    href: "https://www.shiprocket.in/encyclopedia/bulk-shipping/",
  },
  {
    title: "API",
    excerpt:
      "What is API and Its Importance in eCommerce Shipping? The Application Programming Interface consists of several open endpoints to a defined request and response system. eCommerce Shippin [...]",
    href: "https://www.shiprocket.in/encyclopedia/api/",
  },
  {
    title: "AWB",
    excerpt:
      "AWB - Knowing the Full Form & Understanding the Concept. AWB is the abbreviation of Airway Bill. An airway bill is the bill of lading when a particular consignment is shipped with a couri [...]",
    href: "https://www.shiprocket.in/encyclopedia/awb/",
  },
  {
    title: "Air Carrier",
    excerpt:
      "What is an Air Carrier? Air Carrier is the courier company that helps deliver the parcels to the customer's doorstep through the medium of air transport. Often, ecommerce shipments are shippe [...]",
    href: "https://www.shiprocket.in/encyclopedia/air-carrier/",
  },
];

const PAGE_SIZE = 12;

const Encyclopedia: React.FC = () => {
  const [keyword, setKeyword] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const query = keyword.trim().toLowerCase();
  const filteredTerms = ENCYCLOPEDIA_TERMS.filter(
    (item) =>
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.excerpt.toLowerCase().includes(query)
  );

  const totalPages = Math.max(1, Math.ceil(filteredTerms.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pageItems = filteredTerms.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleSearchChange = (val: string) => {
    setKeyword(val);
    setCurrentPage(1);
  };

  return (
    <div id="page" className="srec-page">
      {/* Top Promo Strip */}
      <div className="srec-top-strip" role="banner">
        <div className="srec-inner srec-top-strip__inner">
          <p className="srec-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="srec-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="srec-top-strip__cta">
            <span className="srec-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="srec-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srec-main">
        {/* 1. Encyclopedia Banner & Search */}
        <section className="srec-hero">
          <div className="sreb-inner srec-hero__grid">
            <div className="srec-hero__copy">
              <span className="srec-eyebrow">Encyclopedia</span>
              <h1>
                Shiprocket <span className="srec-grad-text">encyclopedia</span>
              </h1>
              <p>
                Helping you learn everything about eCommerce logistics, easy as a
                click of a button.
              </p>

              <form
                role="search"
                onSubmit={(e) => e.preventDefault()}
                className="srec-search-form"
              >
                <input
                  type="text"
                  name="s"
                  placeholder="Enter any keyword"
                  id="searchInput"
                  value={keyword}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="srec-search-input"
                  aria-label="Enter any keyword"
                />
                {keyword && (
                  <button
                    type="button"
                    className="srec-clear-btn"
                    onClick={() => handleSearchChange("")}
                  >
                    Clear
                  </button>
                )}
                <button type="submit" className="srec-search-submit">
                  Search
                </button>
              </form>
            </div>

            <div className="srec-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/encyclopedia.webp"
                alt="img"
              />
            </div>
          </div>
        </section>

        {/* 2. Glossary Terms Grid & Pagination */}
        <section className="srec-glossary">
          <div className="sreb-inner">
            <div className="srec-glossary__head">
              <h2>
                <span className="srec-grad-text">
                  eCommerce &amp; logistics
                </span>{" "}
                terms and definitions
              </h2>
              <p>
                From eCommerce topics to logistics terminology, Shiprocket
                Encyclopedia lets you navigate through them all quickly and
                learn on the go.
              </p>
            </div>

            {pageItems.length === 0 ? (
              <div className="srec-empty">
                <p>
                  No glossary terms matched <strong>“{keyword}”</strong>.
                </p>
                <button
                  type="button"
                  className="srec-reset-btn"
                  onClick={() => handleSearchChange("")}
                >
                  Show all terms
                </button>
              </div>
            ) : (
              <div className="srec-terms-grid">
                {pageItems.map((term) => (
                  <article key={term.href} className="srec-term-card">
                    <h3>
                      <a href={term.href}>{term.title}</a>
                    </h3>
                    <p>{term.excerpt}</p>
                    <a href={term.href} className="srec-read-more">
                      Read More ↗
                    </a>
                  </article>
                ))}
              </div>
            )}

            {filteredTerms.length > 0 && (
              <nav
                className="srec-pagination"
                aria-label="Encyclopedia Pagination"
              >
                <ul id="pagin">
                  {Array.from({ length: totalPages }, (_, idx) => {
                    const p = idx + 1;
                    return (
                      <li key={p}>
                        <button
                          type="button"
                          className={p === safePage ? "active" : ""}
                          onClick={() => {
                            setCurrentPage(p);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                        >
                          {p}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}
          </div>
        </section>

        {/* 3. Growth CTA Banner */}
        <section className="srec-cta">
          <div className="sreb-inner">
            <div className="srec-cta__box">
              <h2>Ready to begin your growth journey?</h2>
              <p>Start without a platform fee. No hidden charges</p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srec-white-btn"
              >
                Sign-Up For Free
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default Encyclopedia;
