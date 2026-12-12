import React, { useState } from "react";
import "./KnowledgeBase.css";

interface KbArticle {
  title: string;
  href: string;
}

interface KbFolder {
  title: string;
  href: string;
  count?: number;
  articles: KbArticle[];
  viewAllHref?: string;
}

interface KbCategory {
  title: string;
  href: string;
  folders: KbFolder[];
}

const KB_CATEGORIES: KbCategory[] = [
  {
    title: "Home",
    href: "/support/solutions/152000000024",
    folders: [
      {
        title: "Getting Started",
        href: "/support/solutions/folders/152000000081",
        count: 7,
        viewAllHref: "/support/solutions/folders/152000000081",
        articles: [
          {
            title: "How do I sign up for a Shiprocket account?",
            href: "/support/solutions/articles/152000000688-how-do-i-sign-up-for-a-shiprocket-account-",
          },
          {
            title: "What is Shiprocket and how does it work?",
            href: "/support/solutions/articles/152000000689-what-is-shiprocket-and-how-does-it-work-",
          },
          {
            title: "Important Terms All Shiprocket Users Should Know",
            href: "/support/solutions/articles/43000662858-important-terms-all-shiprocket-users-should-know",
          },
          {
            title: "Shiprocket: 3 Tips for Taking Better Shipment Photos",
            href: "/support/solutions/articles/43000661614-shiprocket-3-tips-for-taking-better-shipment-photos",
          },
          {
            title: "Learn More About Your Home Page",
            href: "/support/solutions/articles/43000664218-learn-more-about-your-home-page",
          },
        ],
      },
    ],
  },
  {
    title: "Orders",
    href: "/support/solutions/152000000026",
    folders: [
      {
        title: "New Order",
        href: "/support/solutions/folders/152000000090",
        count: 5,
        articles: [
          {
            title: "How to Create an Order in Shiprocket?",
            href: "/support/solutions/articles/152000000695-how-to-create-an-order-in-shiprocket-",
          },
          {
            title: "How to add an order?",
            href: "/support/solutions/articles/43000661611-how-to-add-an-order-",
          },
          {
            title: "How to create manual order on Shiprocket?",
            href: "/support/solutions/articles/152000000705-how-to-create-manual-order-on-shiprocket-",
          },
          {
            title: "What is Multi Packet Shipment? How to create it?",
            href: "/support/solutions/articles/152000000706-what-is-multi-packet-shipment-how-to-create-it-",
          },
          {
            title: "Learn More About the Shiprocket Orders Screen",
            href: "/support/solutions/articles/43000662878-learn-more-about-the-shiprocket-orders-screen",
          },
        ],
      },
      {
        title: "Process Order",
        href: "/support/solutions/folders/152000000091",
        count: 18,
        viewAllHref: "/support/solutions/folders/152000000091",
        articles: [
          {
            title: "How do I ship an order with Shiprocket?",
            href: "/support/solutions/articles/43000325836-how-do-i-ship-an-order-with-shiprocket-",
          },
          {
            title: "How do I process or ship my orders in bulk?",
            href: "/support/solutions/articles/43000325880-how-do-i-process-or-ship-my-orders-in-bulk-",
          },
          {
            title: "How to change the payment mode of my order?",
            href: "/support/solutions/articles/43000617520-how-to-change-the-payment-mode-of-my-order-",
          },
          {
            title: "How to download a manifest?",
            href: "/support/solutions/articles/43000661615-how-to-download-a-manifest-",
          },
          {
            title: "How to verify my orders in Shiprocket?",
            href: "/support/solutions/articles/43000662581-how-to-verify-my-orders-in-shiprocket-",
          },
        ],
      },
      {
        title: "Pickups",
        href: "/support/solutions/folders/152000000092",
        count: 23,
        viewAllHref: "/support/solutions/folders/152000000092",
        articles: [
          {
            title: "What is a pickup ID?",
            href: "/support/solutions/articles/43000662582-what-is-a-pickup-id-",
          },
          {
            title: "How do I find my pickup ID?",
            href: "/support/solutions/articles/43000662583-how-do-i-find-my-pickup-id-",
          },
          {
            title: "Can shipments be moved from one pickup ID to another?",
            href: "/support/solutions/articles/43000662584-can-shipments-be-moved-from-one-pickup-id-to-another-",
          },
          {
            title: "Pickup ID vs. Manifest ID - Know the Difference",
            href: "/support/solutions/articles/43000662586-pickup-id-vs-manifest-id-know-the-difference",
          },
          {
            title: "Why I'm unable to request a pickup for my shipments? Please help!",
            href: "/support/solutions/articles/43000662724-why-i-m-unable-to-request-a-pickup-for-my-shipments-please-help-",
          },
        ],
      },
      {
        title: "RTO Orders",
        href: "/support/solutions/folders/152000000094",
        count: 10,
        viewAllHref: "/support/solutions/folders/152000000094",
        articles: [
          {
            title: "Will I be charged for RTO?",
            href: "/support/solutions/articles/43000479584-will-i-be-charged-for-rto-",
          },
          {
            title: "How to block ODA (Out of Delivery Area) pincodes?",
            href: "/support/solutions/articles/43000590102-how-to-block-oda-out-of-delivery-area-pincodes-",
          },
          {
            title: "How to block RTO (Return to Origin) pincodes?",
            href: "/support/solutions/articles/43000590106-how-to-block-rto-return-to-origin-pincodes-",
          },
          {
            title: "Why are there additional charges for weight and RTO on my account?",
            href: "/support/solutions/articles/43000460575-why-are-there-additional-charges-for-weight-and-rto-on-my-account-",
          },
          {
            title: "Where can I view my RTO orders?",
            href: "/support/solutions/articles/43000662716-where-can-i-view-my-rto-orders-",
          },
        ],
      },
      {
        title: "Delivery Dispute",
        href: "/support/solutions/folders/152000000095",
        count: 6,
        viewAllHref: "/support/solutions/folders/152000000095",
        articles: [
          {
            title: "How to raise a delivery dispute in Shiprocket?",
            href: "/support/solutions/articles/152000000285-how-to-raise-a-delivery-dispute-in-shiprocket-",
          },
          {
            title: "How to File a Delivery Dispute for a Missing or Incorrectly Delivered Shipment?",
            href: "/support/solutions/articles/43000659105-how-to-file-a-delivery-dispute-for-a-missing-or-incorrectly-delivered-shipment-",
          },
          {
            title: "How to raise a complaint for delivery delay?",
            href: "/support/solutions/articles/43000430317-how-to-raise-a-complaint-for-delivery-delay-",
          },
          {
            title: "How to raise an escalation against a fake POD?",
            href: "/support/solutions/articles/43000618709-how-to-raise-an-escalation-against-a-fake-pod-",
          },
          {
            title: "What Is RTO Delay Escalation and How to Raise it?",
            href: "/support/solutions/articles/152000000483-what-is-rto-delay-escalation-and-how-to-raise-it-",
          },
        ],
      },
      {
        title: "NDR",
        href: "/support/solutions/folders/152000000132",
        count: 8,
        viewAllHref: "/support/solutions/folders/152000000132",
        articles: [
          {
            title: "What is NDR?",
            href: "/support/solutions/articles/43000664209-what-is-ndr-",
          },
          {
            title: "How to Process an NDR?",
            href: "/support/solutions/articles/43000664210-how-to-process-an-ndr-",
          },
          {
            title: "What is the process time for NDR?",
            href: "/support/solutions/articles/43000664212-what-is-the-process-time-for-ndr-",
          },
          {
            title: "How to escalate my NDR reattempt request?",
            href: "/support/solutions/articles/43000664214-how-to-escalate-my-ndr-reattempt-request-",
          },
          {
            title: "How many attempts will be made by the courier company to deliver my order?",
            href: "/support/solutions/articles/43000664215-how-many-attempts-will-be-made-by-the-courier-company-to-deliver-my-order-",
          },
        ],
      },
      {
        title: "Direct Ship",
        href: "/support/solutions/folders/152000000157",
        count: 2,
        articles: [
          {
            title: "What is Shiprocket Direct-Ship?",
            href: "/support/solutions/articles/152000000952-what-is-shiprocket-direct-ship-",
          },
          {
            title: "How to activate Shiprocket Direct-ship?",
            href: "/support/solutions/articles/152000000953-how-to-activate-shiprocket-direct-ship-",
          },
        ],
      },
    ],
  },
  {
    title: "Return & Refund Management",
    href: "/support/solutions/152000000027",
    folders: [
      {
        title: "Return",
        href: "/support/solutions/folders/152000000096",
        count: 7,
        viewAllHref: "/support/solutions/folders/152000000096",
        articles: [
          {
            title: "How to add a return order?",
            href: "/support/solutions/articles/43000463528-how-to-add-a-return-order-",
          },
          {
            title: "How to reassign a return order?",
            href: "/support/solutions/articles/43000474417-how-to-reassign-a-return-order-",
          },
          {
            title: "How to process a New Return Request?",
            href: "/support/solutions/articles/43000536509-how-to-process-a-new-return-request-",
          },
          {
            title: "How to cancel a return order?",
            href: "/support/solutions/articles/43000611718-how-to-cancel-a-return-order-",
          },
          {
            title: "How to enable Quality Check for Returns?",
            href: "/support/solutions/articles/43000658274-how-to-enable-quality-check-for-returns-",
          },
        ],
      },
      {
        title: "Refund",
        href: "/support/solutions/folders/152000000097",
        count: 5,
        articles: [
          {
            title: "How to edit and customise refund settings?",
            href: "/support/solutions/articles/43000591470-how-to-edit-and-customise-refund-settings-",
          },
          {
            title: "What are the modes of Refund I can offer to my customers?",
            href: "/support/solutions/articles/43000658282-what-are-the-modes-of-refund-i-can-offer-to-my-customers-",
          },
          {
            title: "Can I decide when to initiate a refund on a return order?",
            href: "/support/solutions/articles/43000658283-can-i-decide-when-to-initiate-a-refund-on-a-return-order-",
          },
          {
            title: "How can I auto refund a buyer?",
            href: "/support/solutions/articles/43000658284-how-can-i-auto-refund-a-buyer-",
          },
          {
            title: "How to activate “refund” on my post ship tracking page?",
            href: "/support/solutions/articles/43000591468-how-to-activate-refund-on-my-post-ship-tracking-page-",
          },
        ],
      },
    ],
  },
  {
    title: "Delivery Boost",
    href: "/support/solutions/152000000028",
    folders: [
      {
        title: "Delivery Boost",
        href: "/support/solutions/folders/152000000098",
        count: 13,
        viewAllHref: "/support/solutions/folders/152000000098",
        articles: [
          {
            title: "What is Delivery Boost?",
            href: "/support/solutions/articles/152000000381-what-is-delivery-boost-",
          },
          {
            title: "What are the features and benefits of Delivery Boost?",
            href: "/support/solutions/articles/152000000382-what-are-the-features-and-benefits-of-delivery-boost-",
          },
          {
            title: "How can I join Delivery Boost?",
            href: "/support/solutions/articles/152000000383-how-can-i-join-delivery-boost-",
          },
          {
            title: "How I can try the Demo of Delivery Boost?",
            href: "/support/solutions/articles/152000000384-how-i-can-try-the-demo-of-delivery-boost-",
          },
          {
            title: "How will I be charged for using the Delivery Boost service?",
            href: "/support/solutions/articles/152000000385-how-will-i-be-charged-for-using-the-delivery-boost-service-",
          },
        ],
      },
    ],
  },
  {
    title: "Weight Management",
    href: "/support/solutions/152000000029",
    folders: [
      {
        title: "Weight Discrepancy",
        href: "/support/solutions/folders/152000000099",
        count: 8,
        viewAllHref: "/support/solutions/folders/152000000099",
        articles: [
          {
            title: "Why there is a weight discrepancy pop up on my screen?",
            href: "/support/solutions/articles/43000664197-why-there-is-a-weight-discrepancy-pop-up-on-my-screen-",
          },
          {
            title: "Please explain the Weight Discrepancy tab",
            href: "/support/solutions/articles/43000664200-please-explain-the-weight-discrepancy-tab",
          },
          {
            title: "Explain the different types of weight terminology used in the platform?",
            href: "/support/solutions/articles/43000664201-explain-the-different-types-of-weight-terminology-used-in-the-platform-",
          },
          {
            title: "What are the packaging tips to reduce weight errors in shipping?",
            href: "/support/solutions/articles/43000664203-what-are-the-packaging-tips-to-reduce-weight-errors-in-shipping-",
          },
          {
            title: "How to calculate the volumetric weight of my shipment?",
            href: "/support/solutions/articles/43000664204-how-to-calculate-the-volumetric-weight-of-my-shipment-",
          },
        ],
      },
      {
        title: "Weight Freeze",
        href: "/support/solutions/folders/152000000100",
        count: 1,
        articles: [
          {
            title: "I want to freeze the weight and dimensions of my product",
            href: "/support/solutions/articles/43000664207-i-want-to-freeze-the-weight-and-dimensions-of-my-product",
          },
        ],
      },
    ],
  },
  {
    title: "Setup & Manage",
    href: "/support/solutions/152000000030",
    folders: [
      {
        title: "Channels",
        href: "/support/solutions/folders/152000000101",
        count: 22,
        viewAllHref: "/support/solutions/folders/152000000101",
        articles: [
          {
            title: "How do I integrate Amazon as a channel?",
            href: "/support/solutions/articles/43000659842-how-do-i-integrate-amazon-as-a-channel-",
          },
          {
            title: "How Do I integrate Woocommerce with Shiprocket?",
            href: "/support/solutions/articles/43000659882-how-do-i-integrate-woocommerce-with-shiprocket-",
          },
          {
            title: "How do I integrate Shopify as a channel with Shiprocket ?",
            href: "/support/solutions/articles/43000659886-how-do-i-integrate-shopify-as-a-channel-with-shiprocket-",
          },
          {
            title: "How do I integrate Unicommerce with Shiprocket?",
            href: "/support/solutions/articles/43000659888-how-do-i-integrate-unicommerce-with-shiprocket-",
          },
          {
            title: "What Is a Pull Order Status Mapper?",
            href: "/support/solutions/articles/43000659894-what-is-a-pull-order-status-mapper-",
          },
        ],
      },
      {
        title: "Catalogue",
        href: "/support/solutions/folders/152000000102",
        count: 3,
        articles: [
          {
            title: "How to Import your master catalog to Shiprocket?",
            href: "/support/solutions/articles/43000326033-how-to-import-your-master-catalog-to-shiprocket-",
          },
          {
            title: "How do I link my sales channel catalog to my master catalogue?",
            href: "/support/solutions/articles/43000480791-how-do-i-link-my-sales-channel-catalog-to-my-master-catalogue-",
          },
          {
            title: "Can I Create an Order Without Adding Product to the Catalog?",
            href: "/support/solutions/articles/43000324915-can-i-create-an-order-without-adding-product-to-the-catalog-",
          },
        ],
      },
      {
        title: "Courier",
        href: "/support/solutions/folders/152000000103",
        count: 7,
        viewAllHref: "/support/solutions/folders/152000000103",
        articles: [
          {
            title: "How to set courier priority?",
            href: "/support/solutions/articles/152000000256-how-to-set-courier-priority-",
          },
          {
            title: "How to block and unblock ODA and RTO pincodes?",
            href: "/support/solutions/articles/152000000259-how-to-block-and-unblock-oda-and-rto-pincodes-",
          },
          {
            title: "How to set Courier Rules?",
            href: "/support/solutions/articles/152000000257-how-to-set-courier-rules-",
          },
          {
            title: "How to Activate or Deactivate Couriers?",
            href: "/support/solutions/articles/152000000258-how-to-activate-or-deactivate-couriers-",
          },
          {
            title: "What if no courier rule is applicable?",
            href: "/support/solutions/articles/152000000260-what-if-no-courier-rule-is-applicable-",
          },
        ],
      },
      {
        title: "Packaging",
        href: "/support/solutions/folders/152000000104",
        count: 6,
        viewAllHref: "/support/solutions/folders/152000000104",
        articles: [
          {
            title: "What kind of packaging is available with Shiprocket Fulfillment?",
            href: "/support/solutions/articles/43000588667-what-kind-of-packaging-is-available-with-shiprocket-fulfillment-",
          },
          {
            title: "Can I use my packaging?",
            href: "/support/solutions/articles/43000588671-can-i-use-my-packaging-",
          },
          {
            title: "I want to edit or modify my packaging. How do I do it?",
            href: "/support/solutions/articles/43000588673-i-want-to-edit-or-modify-my-packaging-how-do-i-do-it-",
          },
          {
            title: "Will you charge me for packaging if my order remains undelivered or move to the RTO status?",
            href: "/support/solutions/articles/43000588676-will-you-charge-me-for-packaging-if-my-order-remains-undelivered-or-move-to-the-rto-status-",
          },
          {
            title: "I want to check what packaging you used for my products?",
            href: "/support/solutions/articles/43000588678-i-want-to-check-what-packaging-you-used-for-my-products-",
          },
        ],
      },
      {
        title: "Customers",
        href: "/support/solutions/folders/152000000105",
        count: 3,
        articles: [
          {
            title: "How to add and search your customer's details in Shiprocket?",
            href: "/support/solutions/articles/43000544769-how-to-add-and-search-your-customer-s-details-in-shiprocket-",
          },
          {
            title: "What are the benefits of saving customer details in Shiprocket?",
            href: "/support/solutions/articles/152000000939-what-are-the-benefits-of-saving-customer-details-in-shiprocket-",
          },
          {
            title: "What Customer Insights Can You Gain from Shiprocket's Customer Profiles?",
            href: "/support/solutions/articles/152000000940-what-customer-insights-can-you-gain-from-shiprocket-s-customer-profiles-",
          },
        ],
      },
    ],
  },
  {
    title: "Buyer Experience",
    href: "/support/solutions/152000000031",
    folders: [
      {
        title: "Brand Boost",
        href: "/support/solutions/folders/152000000106",
        count: 6,
        viewAllHref: "/support/solutions/folders/152000000106",
        articles: [
          {
            title: "What is Shiprocket Brand Boost?",
            href: "/support/solutions/articles/152000000941-what-is-shiprocket-brand-boost-",
          },
          {
            title: "What are the benefits of Using Shiprocket Brand Boost?",
            href: "/support/solutions/articles/152000000942-what-are-the-benefits-of-using-shiprocket-brand-boost-",
          },
          {
            title: "How to Use Shiprocket Brand Boost?",
            href: "/support/solutions/articles/152000000943-how-to-use-shiprocket-brand-boost-",
          },
          {
            title: "What is the difference between basic tracking page and Shiprocket Brand Boost?",
            href: "/support/solutions/articles/152000000944-what-is-the-difference-between-basic-tracking-page-and-shiprocket-brand-boost-",
          },
          {
            title: "Want to Empower Your Customers? Unlock Shiprocket's Order Tracking Widget",
            href: "/support/solutions/articles/152000000945-want-to-empower-your-customers-unlock-shiprocket-s-order-tracking-widget",
          },
        ],
      },
      {
        title: "Buyer Communication",
        href: "/support/solutions/folders/152000000107",
        count: 12,
        viewAllHref: "/support/solutions/folders/152000000107",
        articles: [
          {
            title: "What are Buyer Communication Settings?",
            href: "/support/solutions/articles/43000581584-what-are-buyer-communication-settings-",
          },
          {
            title: "How to customize my email notifications?",
            href: "/support/solutions/articles/43000581593-how-to-customize-my-email-notifications-",
          },
          {
            title: "I don’t want to send any order notification from Shiprocket. Help me!",
            href: "/support/solutions/articles/43000581604-i-don-t-want-to-send-any-order-notification-from-shiprocket-help-me-",
          },
          {
            title: "What is Whatsapp communication and how is it helpful?",
            href: "/support/solutions/articles/152000000315-what-is-whatsapp-communication-and-how-is-it-helpful-",
          },
          {
            title: "How can I select or customize the flow of WhatsApp Communication?",
            href: "/support/solutions/articles/152000000316-how-can-i-select-or-customize-the-flow-of-whatsapp-communication-",
          },
        ],
      },
      {
        title: "Return & Refunds",
        href: "/support/solutions/folders/152000000108",
        count: 1,
        articles: [
          {
            title: "How does the return process work?",
            href: "/support/solutions/articles/152000000719-how-does-the-return-process-work-",
          },
        ],
      },
    ],
  },
  {
    title: "Billing",
    href: "/support/solutions/152000000032",
    folders: [
      {
        title: "Early COD",
        href: "/support/solutions/folders/152000000109",
        count: 2,
        articles: [
          {
            title: "What is Shiprocket Early COD? Should I opt for it?",
            href: "/support/solutions/articles/43000538961-what-is-shiprocket-early-cod-should-i-opt-for-it-",
          },
          {
            title: "How to activate Early COD for my Shiprocket account?",
            href: "/support/solutions/articles/43000538964-how-to-activate-early-cod-for-my-shiprocket-account-",
          },
        ],
      },
      {
        title: "Postpaid",
        href: "/support/solutions/folders/152000000110",
        count: 2,
        articles: [
          {
            title: "I have already activated Shiprocket Postpaid, but it's not showing active for my account.",
            href: "/support/solutions/articles/43000664190-i-have-already-activated-shiprocket-postpaid-but-it-s-not-showing-active-for-my-account-",
          },
          {
            title: "What is Shiprocket Postpaid? How do I activate it?",
            href: "/support/solutions/articles/152000000176-what-is-shiprocket-postpaid-how-do-i-activate-it-",
          },
        ],
      },
      {
        title: "COD Remittance",
        href: "/support/solutions/folders/152000000111",
        count: 2,
        articles: [
          {
            title: "I want to check how much COD is pending to be remitted?",
            href: "/support/solutions/articles/43000664187-i-want-to-check-how-much-cod-is-pending-to-be-remitted-",
          },
          {
            title: "How soon can I receive my COD amount in my bank account?",
            href: "/support/solutions/articles/43000463560-how-soon-can-i-receive-my-cod-amount-in-my-bank-account-",
          },
        ],
      },
      {
        title: "Plan Details",
        href: "/support/solutions/folders/152000000112",
        count: 4,
        articles: [
          {
            title: "What are the available plans in Shiprocket and which one would be the most suitable for my shipping needs?",
            href: "/support/solutions/articles/152000000250-what-are-the-available-plans-in-shiprocket-and-which-one-would-be-the-most-suitable-for-my-shipping-n",
          },
          {
            title: "Can I upgrade and downgrade my plan at any time?",
            href: "/support/solutions/articles/152000000251-can-i-upgrade-and-downgrade-my-plan-at-any-time-",
          },
          {
            title: "How do I recharge my Shiprocket wallet?",
            href: "/support/solutions/articles/43000660009-how-do-i-recharge-my-shiprocket-wallet-",
          },
          {
            title: "I want to upgrade my Shiprocket plan. How do I do it?",
            href: "/support/solutions/articles/43000664188-i-want-to-upgrade-my-shiprocket-plan-how-do-i-do-it-",
          },
        ],
      },
      {
        title: "Invoice Management",
        href: "/support/solutions/folders/152000000137",
        count: 1,
        articles: [
          {
            title: "How many times do I get freight invoices in a month?",
            href: "/support/solutions/articles/43000337306-how-many-times-do-i-get-freight-invoices-in-a-month-",
          },
        ],
      },
    ],
  },
  {
    title: "ONDC",
    href: "/support/solutions/152000000040",
    folders: [
      {
        title: "Getting Started",
        href: "/support/solutions/folders/152000000143",
        count: 6,
        viewAllHref: "/support/solutions/folders/152000000143",
        articles: [
          {
            title: "What are the compelling reasons for a seller to join the ONDC network?",
            href: "/support/solutions/articles/152000000787-what-are-the-compelling-reasons-for-a-seller-to-join-the-ondc-network-",
          },
          {
            title: "What benefits does onboarding onto the ONDC network through Shiprocket offer?",
            href: "/support/solutions/articles/152000000788-what-benefits-does-onboarding-onto-the-ondc-network-through-shiprocket-offer-",
          },
          {
            title: "What documents are necessary for the onboarding process?",
            href: "/support/solutions/articles/152000000789-what-documents-are-necessary-for-the-onboarding-process-",
          },
          {
            title: "What additional recurring charges should I be aware of, aside from the sales commission on orders?",
            href: "/support/solutions/articles/152000000790-what-additional-recurring-charges-should-i-be-aware-of-aside-from-the-sales-commission-on-orders-",
          },
          {
            title: "Do buyer apps tend to prioritise displaying products from seller apps?",
            href: "/support/solutions/articles/152000000791-do-buyer-apps-tend-to-prioritise-displaying-products-from-seller-apps-",
          },
        ],
      },
      {
        title: "Catalogue Update & Visibility",
        href: "/support/solutions/folders/152000000144",
        count: 4,
        articles: [
          {
            title: "What are the steps involved in adding the catalogue?",
            href: "/support/solutions/articles/152000000793-what-are-the-steps-involved-in-adding-the-catalogue-",
          },
          {
            title: "Is it possible to set different prices for products on the ONDC platform?",
            href: "/support/solutions/articles/152000000794-is-it-possible-to-set-different-prices-for-products-on-the-ondc-platform-",
          },
          {
            title: "What is the process after uploading the catalogue?",
            href: "/support/solutions/articles/152000000795-what-is-the-process-after-uploading-the-catalogue-",
          },
          {
            title: "Is there a specific time frame for updating the catalogue, and what specific details can be updated at the SKU or product level?",
            href: "/support/solutions/articles/152000000796-is-there-a-specific-time-frame-for-updating-the-catalogue-and-what-specific-details-can-be-updated-a",
          },
        ],
      },
      {
        title: "Order Processing",
        href: "/support/solutions/folders/152000000145",
        count: 4,
        articles: [
          {
            title: "How can I access and monitor orders received through the ONDC channel?",
            href: "/support/solutions/articles/152000000797-how-can-i-access-and-monitor-orders-received-through-the-ondc-channel-",
          },
          {
            title: "Do all orders received through ONDC require shipment exclusively through Shiprocket?",
            href: "/support/solutions/articles/152000000798-do-all-orders-received-through-ondc-require-shipment-exclusively-through-shiprocket-",
          },
          {
            title: "Is Shiprocket planning to implement specific courier rules to identify such orders?",
            href: "/support/solutions/articles/152000000799-is-shiprocket-planning-to-implement-specific-courier-rules-to-identify-such-orders-",
          },
          {
            title: "Are there specific ONDC brand packaging requirements for shipping the products?",
            href: "/support/solutions/articles/152000000800-are-there-specific-ondc-brand-packaging-requirements-for-shipping-the-products-",
          },
        ],
      },
      {
        title: "Remittances and Billing",
        href: "/support/solutions/folders/152000000146",
        count: 7,
        viewAllHref: "/support/solutions/folders/152000000146",
        articles: [
          {
            title: "When can I expect to receive the remittance for the order value, and what is the frequency of the payment?",
            href: "/support/solutions/articles/152000000801-when-can-i-expect-to-receive-the-remittance-for-the-order-value-and-what-is-the-frequency-of-the-pay",
          },
          {
            title: "What is the process for confirming the receipt of remittance for the orders?",
            href: "/support/solutions/articles/152000000802-what-is-the-process-for-confirming-the-receipt-of-remittance-for-the-orders-",
          },
          {
            title: "Who will receive notification about the shipment cancellation, the buyer or our team?",
            href: "/support/solutions/articles/152000000803-who-will-receive-notification-about-the-shipment-cancellation-the-buyer-or-our-team-",
          },
          {
            title: "What is the amount I can expect to receive for a sale made through ONDC?",
            href: "/support/solutions/articles/152000000804-what-is-the-amount-i-can-expect-to-receive-for-a-sale-made-through-ondc-",
          },
          {
            title: "Will there be a commission fee for reverse pickup?",
            href: "/support/solutions/articles/152000000805-will-there-be-a-commission-fee-for-reverse-pickup-",
          },
        ],
      },
      {
        title: "In-transit/Post-Delivery Issues",
        href: "/support/solutions/folders/152000000147",
        count: 3,
        articles: [
          {
            title: "What is the process for identifying and addressing customer concerns effectively?",
            href: "/support/solutions/articles/152000000808-what-is-the-process-for-identifying-and-addressing-customer-concerns-effectively-",
          },
          {
            title: "How are post-delivery returns and concerns, such as product damage or destruction, addressed?",
            href: "/support/solutions/articles/152000000809-how-are-post-delivery-returns-and-concerns-such-as-product-damage-or-destruction-addressed-",
          },
          {
            title: "What is the procedure for raising and addressing operational issues?",
            href: "/support/solutions/articles/152000000810-what-is-the-procedure-for-raising-and-addressing-operational-issues-",
          },
        ],
      },
      {
        title: "Return Policy",
        href: "/support/solutions/folders/152000000148",
        count: 5,
        articles: [
          {
            title: "What is the specified timeframe within which the buyer should initiate a return request?",
            href: "/support/solutions/articles/152000000811-what-is-the-specified-timeframe-within-which-the-buyer-should-initiate-a-return-request-",
          },
          {
            title: "Where can I find and review my return orders?",
            href: "/support/solutions/articles/152000000812-where-can-i-find-and-review-my-return-orders-",
          },
          {
            title: "What are the available options for managing return orders?",
            href: "/support/solutions/articles/152000000813-what-are-the-available-options-for-managing-return-orders-",
          },
          {
            title: "How does the product get returned when a customer complaint has been accepted, and should it be returned through Shiprocket or Non- Shiprocket logistics courier partner?",
            href: "/support/solutions/articles/152000000814-how-does-the-product-get-returned-when-a-customer-complaint-has-been-accepted-and-should-it-be-retur",
          },
          {
            title: "Who is responsible for resolving buyer disputes if, as a seller, I choose not to address the buyer's complaint?",
            href: "/support/solutions/articles/152000000815-who-is-responsible-for-resolving-buyer-disputes-if-as-a-seller-i-choose-not-to-address-the-buyer-s-",
          },
        ],
      },
    ],
  },
  {
    title: "Shiprocket X",
    href: "/support/solutions/152000000033",
    folders: [
      {
        title: "International Shipping",
        href: "/support/solutions/folders/152000000113",
        count: 7,
        viewAllHref: "/support/solutions/folders/152000000113",
        articles: [
          {
            title: "What is the process to get the shipping Bills?",
            href: "/support/solutions/articles/152000000278-what-is-the-process-to-get-the-shipping-bills-",
          },
          {
            title: "What is the delivery TAT for different international couriers?",
            href: "/support/solutions/articles/152000000279-what-is-the-delivery-tat-for-different-international-couriers-",
          },
          {
            title: "What is the TAT for international shipping bills?",
            href: "/support/solutions/articles/152000000280-what-is-the-tat-for-international-shipping-bills-",
          },
          {
            title: "Why can't I ship more than 30 KGs from Shiprocket?",
            href: "/support/solutions/articles/152000000282-why-can-t-i-ship-more-than-30-kgs-from-shiprocket-",
          },
          {
            title: "What all carriers does Shiprocket have for international shipping?",
            href: "/support/solutions/articles/152000000283-what-all-carriers-does-shiprocket-have-for-international-shipping-",
          },
        ],
      },
      {
        title: "International KYC",
        href: "/support/solutions/folders/152000000114",
        count: 2,
        articles: [
          {
            title: "How to do International KYC?",
            href: "/support/solutions/articles/152000000281-how-to-do-international-kyc-",
          },
          {
            title: "When will my International KYC be approved?",
            href: "/support/solutions/articles/152000000284-when-will-my-international-kyc-be-approved-",
          },
        ],
      },
    ],
  },
  {
    title: "Tools",
    href: "/support/solutions/152000000034",
    folders: [
      {
        title: "Rate Calculator",
        href: "/support/solutions/folders/152000000115",
        count: 5,
        articles: [
          {
            title: "How to calculate my shipping rate?",
            href: "/support/solutions/articles/43000664182-how-to-calculate-my-shipping-rate-",
          },
          {
            title: "What do we mean by shipment forward charges and RTO charges?",
            href: "/support/solutions/articles/43000664183-what-do-we-mean-by-shipment-forward-charges-and-rto-charges-",
          },
          {
            title: "Explaining shipping zones: How shipment zones affect order fulfillment and rates?",
            href: "/support/solutions/articles/43000664184-explaining-shipping-zones-how-shipment-zones-affect-order-fulfillment-and-rates-",
          },
          {
            title: "I want to send my shipment outside India. How do I check the international shipping rate in Shiprocket?",
            href: "/support/solutions/articles/43000664185-i-want-to-send-my-shipment-outside-india-how-do-i-check-the-international-shipping-rate-in-shiprocke",
          },
          {
            title: "How to check the applied COD charges?",
            href: "/support/solutions/articles/152000000168-how-to-check-the-applied-cod-charges-",
          },
        ],
      },
      {
        title: "Rate Card",
        href: "/support/solutions/folders/152000000116",
        count: 4,
        articles: [
          {
            title: "Can I see all Shiprocket rates in one place?",
            href: "/support/solutions/articles/152000000171-can-i-see-all-shiprocket-rates-in-one-place-",
          },
          {
            title: "How to compare different Shiprocket plans rates while using filters?",
            href: "/support/solutions/articles/152000000172-how-to-compare-different-shiprocket-plans-rates-while-using-filters-",
          },
          {
            title: "What is Forward, Reverse and Document in the Rate Card?",
            href: "/support/solutions/articles/152000000173-what-is-forward-reverse-and-document-in-the-rate-card-",
          },
          {
            title: "What is Minimum Weight?",
            href: "/support/solutions/articles/152000000175-what-is-minimum-weight-",
          },
        ],
      },
      {
        title: "Bulk Print Actions",
        href: "/support/solutions/folders/152000000117",
        count: 3,
        articles: [
          {
            title: "How do I create Manifest in Bulk?",
            href: "/support/solutions/articles/43000463610-how-do-i-create-manifest-in-bulk-",
          },
          {
            title: "How do I bulk import orders from sales channels?",
            href: "/support/solutions/articles/43000480754-how-do-i-bulk-import-orders-from-sales-channels-",
          },
          {
            title: "How to generate invoice and label for single and bulk order?",
            href: "/support/solutions/articles/43000326567-how-to-generate-invoice-and-label-for-single-and-bulk-order-",
          },
        ],
      },
      {
        title: "Reports",
        href: "/support/solutions/folders/152000000118",
        count: 9,
        viewAllHref: "/support/solutions/folders/152000000118",
        articles: [
          {
            title: "What are reports and how do I schedule a report?",
            href: "/support/solutions/articles/152000000844-what-are-reports-and-how-do-i-schedule-a-report-",
          },
          {
            title: "Where can I receive my scheduled reports?",
            href: "/support/solutions/articles/152000000845-where-can-i-receive-my-scheduled-reports-",
          },
          {
            title: "How do I determine which report to schedule?",
            href: "/support/solutions/articles/152000000846-how-do-i-determine-which-report-to-schedule-",
          },
          {
            title: "Where can I find my scheduled report?",
            href: "/support/solutions/articles/152000000847-where-can-i-find-my-scheduled-report-",
          },
          {
            title: "How can I request a demo of the report?",
            href: "/support/solutions/articles/152000000848-how-can-i-request-a-demo-of-the-report-",
          },
        ],
      },
    ],
  },
  {
    title: "Settings",
    href: "/support/solutions/152000000035",
    folders: [
      {
        title: "Company Settings",
        href: "/support/solutions/folders/152000000120",
        count: 6,
        viewAllHref: "/support/solutions/folders/152000000120",
        articles: [
          {
            title: "What are the basic details required to start shipping with Shiprocket?",
            href: "/support/solutions/articles/43000607399-what-are-the-basic-details-required-to-start-shipping-with-shiprocket-",
          },
          {
            title: "My Bank Verification Got Failed. What Now?",
            href: "/support/solutions/articles/43000486280-my-bank-verification-got-failed-what-now-",
          },
          {
            title: "How do I get KYC verified?",
            href: "/support/solutions/articles/43000659830-how-do-i-get-kyc-verified-",
          },
          {
            title: "What documents are required for KYC verification?",
            href: "/support/solutions/articles/43000662578-what-documents-are-required-for-kyc-verification-",
          },
          {
            title: "My KYC verification failed. What should I do now?",
            href: "/support/solutions/articles/43000662579-my-kyc-verification-failed-what-should-i-do-now-",
          },
        ],
      },
      {
        title: "Billing Settings",
        href: "/support/solutions/folders/152000000122",
        count: 3,
        articles: [
          {
            title: "How many times do I get freight invoices in a month?",
            href: "/support/solutions/articles/43000664192-how-many-times-do-i-get-freight-invoices-in-a-month-",
          },
          {
            title: "Please explain the Paid and Unpaid Freight Invoices.",
            href: "/support/solutions/articles/43000664193-please-explain-the-paid-and-unpaid-freight-invoices-",
          },
          {
            title: "How can I pay my shipping invoice?",
            href: "/support/solutions/articles/43000664195-how-can-i-pay-my-shipping-invoice-",
          },
        ],
      },
      {
        title: "API Settings",
        href: "/support/solutions/folders/152000000123",
        count: 3,
        articles: [
          {
            title: "Shiprocket API Document Helpsheet",
            href: "/support/solutions/articles/43000337456-shiprocket-api-document-helpsheet",
          },
          {
            title: "How to create an API user? Can I have more than one API users?",
            href: "/support/solutions/articles/43000604103-how-to-create-an-api-user-can-i-have-more-than-one-api-users-",
          },
          {
            title: "Facing issue with API integration. Help me!",
            href: "/support/solutions/articles/43000567363-facing-issue-with-api-integration-help-me-",
          },
        ],
      },
      {
        title: "User Role Management",
        href: "/support/solutions/folders/152000000125",
        count: 1,
        articles: [
          {
            title: "How to create Multi-users?",
            href: "/support/solutions/articles/152000000249-how-to-create-multi-users-",
          },
        ],
      },
    ],
  },
  {
    title: "Shipment Features",
    href: "/support/solutions/152000000037",
    folders: [
      {
        title: "Secure Shipment",
        href: "/support/solutions/folders/152000000126",
        count: 4,
        articles: [
          {
            title: "List of Goods Covered Under Shiprocket Secure",
            href: "/support/solutions/articles/43000640224-list-of-goods-covered-under-shiprocket-secure",
          },
          {
            title: "List of Goods Not Covered Under Shiprocket Secure",
            href: "/support/solutions/articles/43000640225-list-of-goods-not-covered-under-shiprocket-secure",
          },
          {
            title: "What Is Shiprocket Secure? How Do I Activate It for My Account?",
            href: "/support/solutions/articles/43000640265-what-is-shiprocket-secure-how-do-i-activate-it-for-my-account-",
          },
          {
            title: "How to activate Shiprocket Secure?",
            href: "/support/solutions/articles/152000000947-how-to-activate-shiprocket-secure-",
          },
        ],
      },
      {
        title: "RTO Score",
        href: "/support/solutions/folders/152000000127",
        count: 10,
        viewAllHref: "/support/solutions/folders/152000000127",
        articles: [
          {
            title: "What is the RTO score feature for you?",
            href: "/support/solutions/articles/152000000308-what-is-the-rto-score-feature-for-you-",
          },
          {
            title: "How can I enable or disable RTO score?",
            href: "/support/solutions/articles/152000000309-how-can-i-enable-or-disable-rto-score-",
          },
          {
            title: "What is High or low RTO predicted order?",
            href: "/support/solutions/articles/152000000310-what-is-high-or-low-rto-predicted-order-",
          },
          {
            title: "What are the benefits of the RTO Score Feature?",
            href: "/support/solutions/articles/152000000311-what-are-the-benefits-of-the-rto-score-feature-",
          },
          {
            title: "What action can I take on High & Low RTO?",
            href: "/support/solutions/articles/152000000312-what-action-can-i-take-on-high-low-rto-",
          },
        ],
      },
    ],
  },
  {
    title: "Mobile App",
    href: "/support/solutions/152000000038",
    folders: [
      {
        title: "Account Setup",
        href: "/support/solutions/folders/152000000128",
        count: 4,
        articles: [
          {
            title: "Download Shiprocket App",
            href: "/support/solutions/articles/43000607376-download-shiprocket-app",
          },
          {
            title: "Why do I need to add my bank account details?",
            href: "/support/solutions/articles/43000607400-why-do-i-need-to-add-my-bank-account-details-",
          },
          {
            title: "Shiprocket App: Can I add my brand logo and product details to the shipping label?",
            href: "/support/solutions/articles/43000607568-shiprocket-app-can-i-add-my-brand-logo-and-product-details-to-the-shipping-label-",
          },
          {
            title: "Can I integrate my sales channel using Shiprocket app?",
            href: "/support/solutions/articles/43000621575-can-i-integrate-my-sales-channel-using-shiprocket-app-",
          },
        ],
      },
      {
        title: "Tracking and Notifications",
        href: "/support/solutions/folders/152000000129",
        count: 2,
        articles: [
          {
            title: "Shiprocket App: Explain Weight Discrepancy tab",
            href: "/support/solutions/articles/43000607411-shiprocket-app-explain-weight-discrepancy-tab",
          },
          {
            title: "Shiprocket App: Shipment weight terms you should know",
            href: "/support/solutions/articles/43000607412-shiprocket-app-shipment-weight-terms-you-should-know",
          },
        ],
      },
      {
        title: "Order Management",
        href: "/support/solutions/folders/152000000130",
        count: 2,
        articles: [
          {
            title: "How to create a return order in Shiprocket App?",
            href: "/support/solutions/articles/43000613131-how-to-create-a-return-order-in-shiprocket-app-",
          },
          {
            title: "Is it possible to reassign my shipment to a different courier partner once the manifest has been generated?",
            href: "/support/solutions/articles/43000632921-is-it-possible-to-reassign-my-shipment-to-a-different-courier-partner-once-the-manifest-has-been-gene",
          },
        ],
      },
      {
        title: "Billing & Recharge",
        href: "/support/solutions/folders/152000000131",
        count: 4,
        articles: [
          {
            title: "Why did you apply additional charges for weight and RTO on my account?",
            href: "/support/solutions/articles/43000607414-why-did-you-apply-additional-charges-for-weight-and-rto-on-my-account-",
          },
          {
            title: "Shiprocket App: When will I receive my COD payment?",
            href: "/support/solutions/articles/43000607415-shiprocket-app-when-will-i-receive-my-cod-payment-",
          },
          {
            title: "Shiprocket App: All about freight invoices",
            href: "/support/solutions/articles/43000607535-shiprocket-app-all-about-freight-invoices",
          },
          {
            title: "Explaining Shiprocket Passbook Charges",
            href: "/support/solutions/articles/43000614621-explaining-shiprocket-passbook-charges",
          },
        ],
      },
    ],
  },
  {
    title: "Shiprocket Fulfillment",
    href: "/support/solutions/152000000039",
    folders: [
      {
        title: "Introduction",
        href: "/support/solutions/folders/152000000133",
        count: 11,
        viewAllHref: "/support/solutions/folders/152000000133",
        articles: [
          {
            title: "What is Shiprocket Fulfillment?",
            href: "/support/solutions/articles/43000585924-what-is-shiprocket-fulfillment-",
          },
          {
            title: "How does SRF work?",
            href: "/support/solutions/articles/43000585925-how-does-srf-work-",
          },
          {
            title: "What is GRN?",
            href: "/support/solutions/articles/43000585929-what-is-grn-",
          },
          {
            title: "What happens when the product goes out of stock?",
            href: "/support/solutions/articles/43000585930-what-happens-when-the-product-goes-out-of-stock-",
          },
          {
            title: "How do you add products to your Shiprocket Fulfillment Account?",
            href: "/support/solutions/articles/43000585926-how-do-you-add-products-to-your-shiprocket-fulfillment-account-",
          },
        ],
      },
      {
        title: "SRF Pricing",
        href: "/support/solutions/folders/152000000134",
        count: 2,
        articles: [
          {
            title: "What exactly is 30-days free storage?",
            href: "/support/solutions/articles/43000587602-what-exactly-is-30-days-free-storage-",
          },
          {
            title: "How do you calculate the volume of my products?",
            href: "/support/solutions/articles/43000587605-how-do-you-calculate-the-volume-of-my-products-",
          },
        ],
      },
      {
        title: "SRF Inventory",
        href: "/support/solutions/folders/152000000135",
        count: 13,
        viewAllHref: "/support/solutions/folders/152000000135",
        articles: [
          {
            title: "How much inventory do you need for SRF?",
            href: "/support/solutions/articles/43000585933-how-much-inventory-do-you-need-for-srf-",
          },
          {
            title: "What criteria are you using to evaluate the quality of inventory?",
            href: "/support/solutions/articles/43000587642-what-criteria-are-you-using-to-evaluate-the-quality-of-inventory-",
          },
          {
            title: "Can I cancel an ASN?",
            href: "/support/solutions/articles/43000587645-can-i-cancel-an-asn-",
          },
          {
            title: "What happens to my QC failed items?",
            href: "/support/solutions/articles/43000587649-what-happens-to-my-qc-failed-items-",
          },
          {
            title: "I want to register for SRF, but my business needs are season specific. Please help!",
            href: "/support/solutions/articles/43000588012-i-want-to-register-for-srf-but-my-business-needs-are-season-specific-please-help-",
          },
        ],
      },
      {
        title: "SRF Packaging",
        href: "/support/solutions/folders/152000000136",
        count: 4,
        articles: [
          {
            title: "What happens in case of a multi-item order?",
            href: "/support/solutions/articles/43000588674-what-happens-in-case-of-a-multi-item-order-",
          },
          {
            title: "When will I be billed for packaging?",
            href: "/support/solutions/articles/43000588675-when-will-i-be-billed-for-packaging-",
          },
          {
            title: "Do I need to provide my packaging preference at the time of product upload?",
            href: "/support/solutions/articles/43000588677-do-i-need-to-provide-my-packaging-preference-at-the-time-of-product-upload-",
          },
          {
            title: "Do I need to mention packaging type for all products?",
            href: "/support/solutions/articles/43000600836-do-i-need-to-mention-packaging-type-for-all-products-",
          },
        ],
      },
    ],
  },
  {
    title: "Shipments",
    href: "/support/solutions/43000368363",
    folders: [
      {
        title: "Custom Buyer Communication",
        href: "/support/solutions/folders/43000570050",
        count: 1,
        articles: [
          {
            title: "How to customize my SMS notifications?",
            href: "/support/solutions/articles/43000581598-how-to-customize-my-sms-notifications-",
          },
        ],
      },
    ],
  },
  {
    title: "Weight Discrepancy",
    href: "/support/solutions/43000368372",
    folders: [
      {
        title: "Shipment Weight",
        href: "/support/solutions/folders/43000435714",
        count: 1,
        articles: [
          {
            title: "Stop Weight Discrepancies Now! Simple Shipping Hacks",
            href: "/support/solutions/articles/152000000950-stop-weight-discrepancies-now-simple-shipping-hacks",
          },
        ],
      },
      {
        title: "Weight Freeze",
        href: "/support/solutions/folders/43000435714",
        count: 1,
        articles: [
          {
            title: "Is there any SOP or Guide document for understanding Weight Freeze?",
            href: "/support/solutions/articles/152000000951-is-there-any-sop-or-guide-document-for-understanding-weight-freeze-",
          },
        ],
      },
    ],
  },
  {
    title: "NDR",
    href: "/support/solutions/43000364719",
    folders: [
      {
        title: "NDR Buyer Flow",
        href: "/support/solutions/folders/43000563250",
        count: 1,
        articles: [
          {
            title: "What is NDR Buyer Panel?",
            href: "/support/solutions/articles/43000479553-what-is-ndr-buyer-panel-",
          },
        ],
      },
    ],
  },
  {
    title: "Setting",
    href: "/support/solutions/43000271414",
    folders: [
      {
        title: "Company Settings",
        href: "/support/solutions/folders/43000441983",
        count: 1,
        articles: [
          {
            title: "How can I add my brand logo and product details to the shipping label?",
            href: "/support/solutions/articles/152000000938-how-can-i-add-my-brand-logo-and-product-details-to-the-shipping-label-",
          },
        ],
      },
    ],
  },
  {
    title: "Shiprocket Mobile App",
    href: "/support/solutions/43000368617",
    folders: [
      {
        title: "General FAQs & Settings",
        href: "/support/solutions/folders/43000574685",
        count: 7,
        viewAllHref: "/support/solutions/folders/43000574685",
        articles: [
          {
            title: "Where can I check my Recharge Logs?",
            href: "/support/solutions/articles/43000607397-where-can-i-check-my-recharge-logs-",
          },
          {
            title: "How to activate and deactivate courier partners?",
            href: "/support/solutions/articles/43000607401-how-to-activate-and-deactivate-courier-partners-",
          },
          {
            title: "Can I submit my KYC details via Shiprocket app?",
            href: "/support/solutions/articles/43000607403-can-i-submit-my-kyc-details-via-shiprocket-app-",
          },
          {
            title: "Shiprocket App: I want to integrate my sales channels?",
            href: "/support/solutions/articles/43000607405-shiprocket-app-i-want-to-integrate-my-sales-channels-",
          },
          {
            title: "How to set the courier priority in Shiprocket App?",
            href: "/support/solutions/articles/43000613110-how-to-set-the-courier-priority-in-shiprocket-app-",
          },
        ],
      },
      {
        title: "Hyperlocal",
        href: "/support/solutions/folders/43000567596",
        count: 2,
        articles: [
          {
            title: "Shiprocket App: How to ship my local orders?",
            href: "/support/solutions/articles/43000594636-shiprocket-app-how-to-ship-my-local-orders-",
          },
          {
            title: "How to select my delivery location on the map?",
            href: "/support/solutions/articles/43000594639-how-to-select-my-delivery-location-on-the-map-",
          },
        ],
      },
      {
        title: "Pickup & Delivery",
        href: "/support/solutions/folders/43000574731",
        count: 4,
        articles: [
          {
            title: "Shiprocket App: How to escalate my order pickup?",
            href: "/support/solutions/articles/43000607543-shiprocket-app-how-to-escalate-my-order-pickup-",
          },
          {
            title: "Shiprocket App: My order hasn't been delivered yet. How to escalate it?",
            href: "/support/solutions/articles/43000607555-shiprocket-app-my-order-hasn-t-been-delivered-yet-how-to-escalate-it-",
          },
          {
            title: "Shiprocket App: How to escalate my NDR reattempt request?",
            href: "/support/solutions/articles/43000616678-shiprocket-app-how-to-escalate-my-ndr-reattempt-request-",
          },
          {
            title: "Shiprocket App: How to process an NDR shipment?",
            href: "/support/solutions/articles/43000617306-shiprocket-app-how-to-process-an-ndr-shipment-",
          },
        ],
      },
      {
        title: "Orders & Shipments",
        href: "/support/solutions/folders/43000574734",
        count: 4,
        articles: [
          {
            title: "Shiprocket App: How to process an order?",
            href: "/support/solutions/articles/43000607560-shiprocket-app-how-to-process-an-order-",
          },
          {
            title: "Shiprocket App: How to generate label and invoice for an order?",
            href: "/support/solutions/articles/43000607566-shiprocket-app-how-to-generate-label-and-invoice-for-an-order-",
          },
          {
            title: "Shiprocket App: How to generate manifest for multiple orders at once?",
            href: "/support/solutions/articles/43000607567-shiprocket-app-how-to-generate-manifest-for-multiple-orders-at-once-",
          },
          {
            title: "What type of orders we can add in Shiprocket mobile app?",
            href: "/support/solutions/articles/43000616667-what-type-of-orders-we-can-add-in-shiprocket-mobile-app-",
          },
        ],
      },
    ],
  },
  {
    title: "Shiprocket Fulfilment",
    href: "/support/solutions/43000367464",
    folders: [
      {
        title: "Introduction",
        href: "/support/solutions/folders/43000570900",
        count: 1,
        articles: [
          {
            title: "Introduction to Account Settings | Shiprocket Fulfillment",
            href: "/support/solutions/articles/43000630544-introduction-to-account-settings-shiprocket-fulfillment",
          },
        ],
      },
    ],
  },
  {
    title: "Billing.",
    href: "/support/solutions/43000271405",
    folders: [
      {
        title: "Billing & Remittance",
        href: "/support/solutions/folders/43000441845",
        count: 2,
        articles: [
          {
            title: "What are the necessary steps to be fulfilled for hassle free COD remittance?",
            href: "/support/solutions/articles/43000463561-what-are-the-necessary-steps-to-be-fulfilled-for-hassle-free-cod-remittance-",
          },
          {
            title: "Instant COD FAQs",
            href: "/support/solutions/articles/152000000970-instant-cod-faqs",
          },
        ],
      },
      {
        title: "Invoice Management",
        href: "/support/solutions/folders/43000441846",
        count: 2,
        articles: [
          {
            title: "How to print eway bill number on shipping label?",
            href: "/support/solutions/articles/43000464674-how-to-print-eway-bill-number-on-shipping-label-",
          },
          {
            title: "What happens if I don't pay my invoice?",
            href: "/support/solutions/articles/43000664194-what-happens-if-i-don-t-pay-my-invoice-",
          },
        ],
      },
      {
        title: "Shiprocket Wallet",
        href: "/support/solutions/folders/43000457767",
        count: 2,
        articles: [
          {
            title: "I'm not able to recharge my wallet. Please help!",
            href: "/support/solutions/articles/43000477892-i-m-not-able-to-recharge-my-wallet-please-help-",
          },
          {
            title: "My transaction is successful, but I haven't received money in my Shiprocket wallet",
            href: "/support/solutions/articles/43000565815-my-transaction-is-successful-but-i-haven-t-received-money-in-my-shiprocket-wallet",
          },
        ],
      },
    ],
  },
  {
    title: "FAQ",
    href: "/support/solutions/43000271415",
    folders: [
      {
        title: "Others",
        href: "/support/solutions/folders/43000441975",
        count: 3,
        articles: [
          {
            title: "Which products are prohibited/dangerous to ship via Shiprocket?",
            href: "/support/solutions/articles/43000460506-which-products-are-prohibited-dangerous-to-ship-via-shiprocket-",
          },
          {
            title: "Whom should I contact - Shiprocket or courier partner?",
            href: "/support/solutions/articles/43000480808-whom-should-i-contact-shiprocket-or-courier-partner-",
          },
          {
            title: "I'm not able to log in to my Shiprocket account",
            href: "/support/solutions/articles/43000480812-i-m-not-able-to-log-in-to-my-shiprocket-account",
          },
        ],
      },
    ],
  },
  {
    title: "Shipping Queries",
    href: "/support/solutions/43000286629",
    folders: [
      {
        title: "International Shipping",
        href: "/support/solutions/folders/43000442071",
        count: 1,
        articles: [
          {
            title: "How can I check if an international pincode is serviceable?",
            href: "/support/solutions/articles/43000340098-how-can-i-check-if-an-international-pincode-is-serviceable-",
          },
        ],
      },
    ],
  },
  {
    title: "fastrr Checkout Articles",
    href: "/support/solutions/152000000041",
    folders: [
      {
        title: "fastrr Checkout:",
        href: "/support/solutions/folders/152000000151",
        count: 8,
        viewAllHref: "/support/solutions/folders/152000000151",
        articles: [
          {
            title: "fastrr Checkout Guide: An Overview of Dashboard",
            href: "/support/solutions/articles/152000000877-fastrr-checkout-guide-an-overview-of-dashboard",
          },
          {
            title: "fastrr Checkout: Manage Shipping Settings",
            href: "/support/solutions/articles/152000000892-fastrr-checkout-manage-shipping-settings",
          },
          {
            title: "fastrr Checkout: Managing Store Settings",
            href: "/support/solutions/articles/152000000891-fastrr-checkout-managing-store-settings",
          },
          {
            title: "fastrr Checkout: Payment",
            href: "/support/solutions/articles/152000000915-fastrr-checkout-payment",
          },
          {
            title: "fastrr Checkout: Platform",
            href: "/support/solutions/articles/152000000916-fastrr-checkout-platform",
          },
        ],
      },
      {
        title: "fastrr Checkout: Manage Discount",
        href: "/support/solutions/folders/152000000155",
        count: 7,
        viewAllHref: "/support/solutions/folders/152000000155",
        articles: [
          {
            title: "fastrr Checkout: Manage Discount",
            href: "/support/solutions/articles/152000000908-fastrr-checkout-manage-discount",
          },
          {
            title: "fastrr Checkout Discount: Amount off products",
            href: "/support/solutions/articles/152000000909-fastrr-checkout-discount-amount-off-products",
          },
          {
            title: "fastrr Checkout Discount: Amount off Cart",
            href: "/support/solutions/articles/152000000910-fastrr-checkout-discount-amount-off-cart",
          },
          {
            title: `fastrr Checkout Discount: Buy "Y" get "X"`,
            href: "/support/solutions/articles/152000000912-fastrr-checkout-discount-buy-y-get-x-",
          },
          {
            title: "fastrr Checkout Discount: Bundle",
            href: "/support/solutions/articles/152000000913-fastrr-checkout-discount-bundle",
          },
        ],
      },
    ],
  },
  {
    title: "myShiprocket Mobile App",
    href: "/support/solutions/152000000042",
    folders: [
      {
        title: "myShiprocket",
        href: "/support/solutions/folders/152000000153",
        count: 6,
        viewAllHref: "/support/solutions/folders/152000000153",
        articles: [
          {
            title: "What is myShiprocket?",
            href: "/support/solutions/articles/152000000893-what-is-myshiprocket-",
          },
          {
            title: "What features does myShiprocket offer?",
            href: "/support/solutions/articles/152000000894-what-features-does-myshiprocket-offer-",
          },
          {
            title: "Why do we onboard buyers on myShiprocket from the tracking screen?",
            href: "/support/solutions/articles/152000000895-why-do-we-onboard-buyers-on-myshiprocket-from-the-tracking-screen-",
          },
          {
            title: "What is the step-by-step onboarding process for myShiprocket on the Shiprocket tracking screen?",
            href: "/support/solutions/articles/152000000896-what-is-the-step-by-step-onboarding-process-for-myshiprocket-on-the-shiprocket-tracking-screen-",
          },
          {
            title: "How can users register on myShiprocket?",
            href: "/support/solutions/articles/152000000897-how-can-users-register-on-myshiprocket-",
          },
        ],
      },
      {
        title: "Shipcoin",
        href: "/support/solutions/folders/152000000154",
        count: 9,
        viewAllHref: "/support/solutions/folders/152000000154",
        articles: [
          {
            title: "What is Shipcoin?",
            href: "/support/solutions/articles/152000000899-what-is-shipcoin-",
          },
          {
            title: "How many Shipcoins can users earn?",
            href: "/support/solutions/articles/152000000900-how-many-shipcoins-can-users-earn-",
          },
          {
            title: "What is the validity of Shipcoins?",
            href: "/support/solutions/articles/152000000901-what-is-the-validity-of-shipcoins-",
          },
          {
            title: "How can I use Shipcoins?",
            href: "/support/solutions/articles/152000000902-how-can-i-use-shipcoins-",
          },
          {
            title: "How do I earn Shipcoins and when will they be credited to my account?",
            href: "/support/solutions/articles/152000000903-how-do-i-earn-shipcoins-and-when-will-they-be-credited-to-my-account-",
          },
        ],
      },
    ],
  },
  {
    title: "Financial Services",
    href: "/support/solutions/152000000062",
    folders: [
      {
        title: "Business Loan",
        href: "/support/solutions/folders/152000000210",
        count: 6,
        viewAllHref: "/support/solutions/folders/152000000210",
        articles: [
          {
            title: "What is Shiprocket Business Loan?",
            href: "/support/solutions/articles/152000000977-what-is-shiprocket-business-loan-",
          },
          {
            title: "What are the features and benefits of Shiprocket Business Loan?",
            href: "/support/solutions/articles/152000000978-what-are-the-features-and-benefits-of-shiprocket-business-loan-",
          },
          {
            title: "How can I apply for Shiprocket Business Loan?",
            href: "/support/solutions/articles/152000000979-how-can-i-apply-for-shiprocket-business-loan-",
          },
          {
            title: "What happens if I pause or discontinue my loan application process?",
            href: "/support/solutions/articles/152000000980-what-happens-if-i-pause-or-discontinue-my-loan-application-process-",
          },
          {
            title: "What should I do if I face an issue or problem during the loan application journey?",
            href: "/support/solutions/articles/152000000981-what-should-i-do-if-i-face-an-issue-or-problem-during-the-loan-application-journey-",
          },
        ],
      },
      {
        title: "Credit Score",
        href: "/support/solutions/folders/152000000211",
        count: 6,
        viewAllHref: "/support/solutions/folders/152000000211",
        articles: [
          {
            title: "What is a CRIF credit score, and why is it important?",
            href: "/support/solutions/articles/152000000985-what-is-a-crif-credit-score-and-why-is-it-important-",
          },
          {
            title: "How is my CRIF credit score calculated?",
            href: "/support/solutions/articles/152000000986-how-is-my-crif-credit-score-calculated-",
          },
          {
            title: "How can I check my CRIF credit score?",
            href: "/support/solutions/articles/152000000987-how-can-i-check-my-crif-credit-score-",
          },
          {
            title: "Does checking my credit score affect it and how often should I check my CRIF credit score?",
            href: "/support/solutions/articles/152000000988-does-checking-my-credit-score-affect-it-and-how-often-should-i-check-my-crif-credit-score-",
          },
          {
            title: "What negatively affects my CRIF credit score?",
            href: "/support/solutions/articles/152000000989-what-negatively-affects-my-crif-credit-score-",
          },
        ],
      },
    ],
  },
];

const KnowledgeBase: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [activeNavTab, setActiveNavTab] = useState<"home" | "solutions">("home");
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);

  const normalizedQuery = searchTerm.trim().toLowerCase();

  const filteredCategories = KB_CATEGORIES.map((category) => {
    if (!normalizedQuery) return category;

    const matchingFolders = category.folders
      .map((folder) => {
        const folderMatches = folder.title.toLowerCase().includes(normalizedQuery);
        const matchingArticles = folder.articles.filter((article) =>
          article.title.toLowerCase().includes(normalizedQuery)
        );

        if (folderMatches) return folder;
        if (matchingArticles.length > 0) {
          return { ...folder, articles: matchingArticles };
        }
        return null;
      })
      .filter((f): f is KbFolder => f !== null);

    if (category.title.toLowerCase().includes(normalizedQuery)) {
      return category;
    }
    if (matchingFolders.length > 0) {
      return { ...category, folders: matchingFolders };
    }
    return null;
  }).filter((c): c is KbCategory => c !== null);

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <div className="srkb-page">
      {/* Banner Header */}
      <div className="srkb-sticky-nav">
      <header className="srkb-banner">
        <div className="srkb-inner srkb-banner__inner">
          <div className="srkb-banner__brand">
            <a
              href="https://support.shiprocket.in"
              className="srkb-logo-link"
              aria-label="Shiprocket Customer Support Home"
            >
              <img
                src="https://s3.amazonaws.com/cdn.freshdesk.com/data/helpdesk/attachments/production/43009794545/logo/yNTOIkjNF7CSR90cvqzClwmiwfw8RV14tQ.png"
                alt="Logo"
                className="srkb-logo-img"
              />
            </a>
            <h1 className="srkb-banner__title">Customer Support</h1>
          </div>
        </div>
      </header>

      {/* Page Tabs */}
      <nav className="srkb-tabs-bar" aria-label="Portal Navigation">
        <div className="srkb-inner srkb-tabs-bar__inner">
          <button
            type="button"
            className="srkb-mobile-toggle"
            aria-label="Toggle navigation links"
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((prev) => !prev)}
          >
            ☰
          </button>

          <div
            className={`srkb-nav-links ${mobileNavOpen ? "is-open" : ""}`}
            id="header-tabs"
          >
            <a
              href="/support/home"
              className={`srkb-nav-link ${
                activeNavTab === "home" ? "is-active" : ""
              }`}
              onClick={() => setActiveNavTab("home")}
            >
              Home
            </a>
            <a
              href="/support/solutions"
              className={`srkb-nav-link ${
                activeNavTab === "solutions" ? "is-active" : ""
              }`}
              onClick={() => setActiveNavTab("solutions")}
            >
              Solutions
            </a>
          </div>
        </div>
      </nav>
      </div>

      {/* Main Content Container */}
      <div className="srkb-inner srkb-body">
        {/* Help Center Search & Ticket Actions */}
        <section className="srkb-help-center" aria-label="Search Knowledge Base">
          <div className="srkb-search-box">
            <h2 className="srkb-search-heading">How can we help you today?</h2>
            <form
              className="srkb-search-form"
              autoComplete="off"
              action="/support/search"
              id="hc-search-form"
              onSubmit={handleSearchSubmit}
            >
              <label htmlFor="support-search-input" className="srkb-sr-only">
                Enter your search term here...
              </label>
              <input
                id="support-search-input"
                type="text"
                name="term"
                placeholder="Enter your search term here..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="srkb-search-input"
              />
              {searchTerm && (
                <button
                  type="button"
                  className="srkb-clear-btn"
                  onClick={() => setSearchTerm("")}
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                className="srkb-search-btn"
                aria-label="Search"
              >
                Search
              </button>
            </form>
          </div>

          <div className="srkb-hc-nav">
            <p className="srkb-login-prompt">
              <a href="/support/login">Login</a> to submit a new ticket
            </p>
            <a
              href="/support/tickets"
              className="srkb-ticket-status-link"
              title="Check ticket status"
            >
              Check ticket status
            </a>
          </div>
        </section>

        {/* Knowledge Base Categories, Folders & Articles */}
        <section
          className="srkb-kb-section"
          id="solutions-index-home"
          aria-labelledby="srkb-kb-heading"
        >
          <h2 id="srkb-kb-heading" className="srkb-kb-heading">
            Knowledge base
          </h2>

          {filteredCategories.length === 0 ? (
            <div className="srkb-empty">
              <p>
                No knowledge base articles or folders matched{" "}
                <strong>“{searchTerm}”</strong>.
              </p>
              <button
                type="button"
                className="srkb-reset-filter-btn"
                onClick={() => setSearchTerm("")}
              >
                Reset search filter
              </button>
            </div>
          ) : (
            <div className="srkb-categories-list">
              {filteredCategories.map((category) => (
                <div key={category.title} className="srkb-category-block">
                  <h3 className="srkb-category-title">
                    <a href={category.href}>{category.title}</a>
                  </h3>

                  <div className="srkb-folders-grid">
                    {category.folders.map((folder, fIdx) => (
                      <section
                        key={`${category.title}-${folder.title}-${fIdx}`}
                        className="srkb-folder-card"
                      >
                        <div className="srkb-folder-lead">
                          <a href={folder.href} title={folder.title}>
                            <span>{folder.title}</span>
                            {typeof folder.count === "number" && (
                              <span className="srkb-item-count">
                                {folder.count}
                              </span>
                            )}
                          </a>
                        </div>

                        <ul className="srkb-article-list">
                          {folder.articles.map((article) => (
                            <li key={article.href} className="srkb-article-item">
                              <a
                                href={article.href}
                                className="srkb-article-link"
                              >
                                {article.title}
                              </a>
                            </li>
                          ))}
                        </ul>

                        {folder.viewAllHref &&
                          typeof folder.count === "number" && (
                            <a
                              href={folder.viewAllHref}
                              className="srkb-view-all"
                            >
                              View all {folder.count}
                            </a>
                          )}
                      </section>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Footer */}
      <footer className="srkb-footer" role="contentinfo">
        <div className="srkb-inner srkb-footer__inner">
          <nav className="srkb-footer-links" aria-label="Footer Navigation">
            <a
              href="/support/home"
              className={activeNavTab === "home" ? "is-active" : ""}
              onClick={() => setActiveNavTab("home")}
            >
              Home
            </a>
            <a
              href="/support/solutions"
              className={activeNavTab === "solutions" ? "is-active" : ""}
              onClick={() => setActiveNavTab("solutions")}
            >
              Solutions
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
};
export default  KnowledgeBase;
