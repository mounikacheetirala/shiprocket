// Every page and its URL. Paths follow the folders under src/pages.
// `aliases` are older URLs that redirect to `path`, so existing links keep working.
import type { ReactElement } from "react";

import CargoShipping from "./pages/products/CargoShipping";
import Quick from "./pages/products/Quick";
import Fulfillment from "./pages/products/Fulfillment";
import ShiprocketX from "./pages/products/ShiprocketX";
import CargoX from "./pages/products/CragoX";
import OceanX from "./pages/products/OceanX";
import Connect from "./pages/products/Connect";
import Fastrr from "./pages/products/Fastrr";
import PromisePage from "./pages/products/Promise";
import ONDC from "./pages/products/ONDC";
import Capital from "./pages/products/Capital";
import Sense from "./pages/products/Sense";
import Trends from "./pages/products/Trends";
import Voice from "./pages/products/Voice";
import DeliveryBoost from "./pages/products/DeliveryBoost";
import DarkStore from "./pages/products/Darkstore";
import DelightTracking from "./pages/products/DelightTracking";
import COD from "./pages/products/COD";
import InstantPickup from "./pages/products/InstantPickup";
import ShiprocketPrime from "./pages/products/ShipRocketPrime";
import Omuni from "./pages/products/Omuni";
import Packaging from "./pages/products/Packaging";
import Copilot from "./pages/products/CoPilot";
import Returns from "./pages/products/Returns";
import CashOnDelivery from "./pages/Platform/CashonDelivery";
import ServiceablePincodes from "./pages/Platform/ServiceablePincode";
import ApiIntegration from "./pages/Platform/ApiIntegration";
import MultiplePickup from "./pages/Platform/MultiplePickup";
import PrintShipping from "./pages/Platform/PrintShipping";
import EmailSms from "./pages/Platform/EmailSms";
import AmazonSelfShip from "./pages/Platform/AmazonSelfShip";
import AllFeatures from "./pages/Platform/AllFeatures";
import CarrierIntegrations from "./pages/Partners/CareerIntegration";
import ChannelIntegrations from "./pages/Partners/ChannelIntegration";
import BecomeAPartner from "./pages/Partners/BecomeaPartner";
import ShippingRateCalculator from "./pages/Resources/ShippingRateCalculator";
import VolumetricCalculator from "./pages/Resources/Volumetric";
import FreeEcommerceTools from "./pages/Resources/FreeEcommerceTools";
import KnowledgeBase from "./pages/Resources/KnowledgeBase";
import Developers from "./pages/Resources/Developers";
import Blog from "./pages/Resources/Blog";
import Encyclopedia from "./pages/Resources/Encyclopedia";
import Ebook from "./pages/Resources/Ebook";
import VideoAudioPodcast from "./pages/Resources/VideoAudioPodcast";
import Faq from "./pages/Resources/Faq";
import DoorstepDelivery from "./pages/Services/DoorstepDelivery";
import SameDayDelivery from "./pages/Services/SameDayDelivery";
import NextDay from "./pages/Services/NextDay";
import Drone from "./pages/Services/Drone";
import MedicalCourier from "./pages/Services/MedicalCourier";
import SportsCourier from "./pages/Services/SportsCourier";
import AutoParts from "./pages/Services/AutoPartsDelivery";
import ToysCourier from "./pages/Services/ToysCourier";
import ComputerCourier from "./pages/Services/ComputerCourier";
import FoodBeverages from "./pages/Services/FoodBeverages";
import FashionCourier from "./pages/Services/FashionCourier";
import DocumentDelivery from "./pages/QuickServices/DocumentDelivery";
import LaptopDelivery from "./pages/QuickServices/LaptopDelivery";
import DelhiCourier from "./pages/TopLocations/CourierinDelhi";
import GurgaonCourier from "./pages/TopLocations/CourierinGurgoan";
import MumbaiCourier from "./pages/TopLocations/CourierinMumbai";
import BangaloreCourier from "./pages/TopLocations/CourierinBangalore";
import AhmedabadCourier from "./pages/TopLocations/CourierinAhmedabad";
import XChannelIntegrations from "./pages/ChannelIntegration";
import XProhibited from "./pages/ShipXResources/Prohibited";
import XBlog from "./pages/ShipXResources/Blog";
import XIntegration from "./pages/ShipXResources/Integration";
import XGettingStarted from "./pages/ShipXResources/GettingStarted";
import XTerms from "./pages/ShipXResources/TermsandConditions";
import IndiaToUk from "./pages/ShipXTopLocations/IndiatoUK";
import IndiaToRussia from "./pages/ShipXTopLocations/IndiatoRussia";
import IndiaToCanada from "./pages/ShipXTopLocations/IndiatoCanada";
import Pricing from "./pages/Pricing";
import TrackOrder from "./pages/TrackOrder";
import Investors from "./pages/Investors";
import CargoRateCalculator from "./pages/CargoRateCalculator";
import TrackCargo from "./pages/TrackCargo";
import QuickBlog from "./pages/QuickBlog";
import ShiprocketFulfillmentSolutionsPage from "./pages/Solutions";
import SrocketFulfillmentRushPagehip from "./pages/Rush";
import ShiprocketFulfillmentNetworkPage from "./pages/Network";
import ShiprocketLogin from "./pages/Login";
import AboutUsPage from "./pages/AboutUs";
import ContactUsPage from "./pages/Contact";
import CustomerStoriesPage from "./pages/Careers";
import AnnouncementsPage from "./pages/investors/Announcements";
import DisclosuresReg46Page from "./pages/investors/Disclosures";
import InvestorContactPage from "./pages/investors/InvestorContactPage";
import InvestorResultsPage from "./pages/investors/InvestorResultPage";
import IpoDisclosuresPage from "./pages/investors/IPODisclosure";
import SustainabilityPage from "./pages/investors/Sustainability";


export const pageRoutes: { path: string; element: ReactElement; aliases: string[] }[] = [
   { path: "/pages/login", element: <ShiprocketLogin />, aliases: ["/login"] },
   { path: "/pages/aboutus", element: <AboutUsPage />, aliases: ["/aboutus"] },
   { path: "/pages/contactus", element: <ContactUsPage />, aliases: ["/contactus"] },
   { path: "/pages/careers", element: <CustomerStoriesPage />, aliases: ["/careers"] },

   { path: "/pages/investors/announcements", element: <AnnouncementsPage />, aliases: ["/announcements"] },
      { path: "/pages/investors/disclosure", element: <DisclosuresReg46Page />, aliases: ["/disclosure"] },
         { path: "/pages/investors/investor-contact", element: <InvestorContactPage />, aliases: ["/investor-contact"] },
   { path: "/pages/investors/result", element: <InvestorResultsPage />, aliases: ["/investor-result"] },
            { path: "/pages/investors/IPODisclosure", element: <IpoDisclosuresPage />, aliases: ["/ipodisclosure"] },
               { path: "/pages/investors/sustainability", element: <SustainabilityPage />, aliases: ["/sustainability"] },





  { path: "/products/cargo", element: <CargoShipping />, aliases: ["/cargo"] },
  { path: "/products/quick", element: <Quick />, aliases: ["/quick"] },
  { path: "/products/fulfillment", element: <Fulfillment />, aliases: ["/fulfillment"] },
  { path: "/products/shiprocketx", element: <ShiprocketX />, aliases: ["/shiprocketX", "/x"] },
  { path: "/products/cargox", element: <CargoX />, aliases: ["/cargoX"] },
  { path: "/products/oceanx", element: <OceanX />, aliases: ["/oceanX"] },
  { path: "/products/connect", element: <Connect />, aliases: ["/connect"] },
  { path: "/products/fastrr", element: <Fastrr />, aliases: ["/fastrr"] },
  { path: "/products/promise", element: <PromisePage />, aliases: ["/promise"] },
  { path: "/products/ondc", element: <ONDC />, aliases: ["/ondc"] },
  { path: "/products/capital", element: <Capital />, aliases: ["/capital"] },
  { path: "/products/sense", element: <Sense />, aliases: ["/sense"] },
  { path: "/products/trends", element: <Trends />, aliases: ["/trends"] },
  { path: "/products/voice", element: <Voice />, aliases: ["/voice"] },
  { path: "/products/delivery-boost", element: <DeliveryBoost />, aliases: ["/deliveryboost"] },
  { path: "/products/darkstore", element: <DarkStore />, aliases: ["/darkstore"] },
  { path: "/products/delight-tracking", element: <DelightTracking />, aliases: ["/delighttracking"] },
  { path: "/products/cod", element: <COD />, aliases: ["/cod"] },
  { path: "/products/instant-pickup", element: <InstantPickup />, aliases: ["/instantpickup"] },
  { path: "/products/shiprocket-prime", element: <ShiprocketPrime />, aliases: ["/shiprocketprime", "/prime"] },
  { path: "/products/omuni", element: <Omuni />, aliases: ["/omuni"] },
  { path: "/products/packaging", element: <Packaging />, aliases: ["/packaging"] },
  { path: "/products/copilot", element: <Copilot />, aliases: ["/copilot"] },
  { path: "/products/returns", element: <Returns />, aliases: ["/returns"] },
  { path: "/platform/cash-on-delivery", element: <CashOnDelivery />, aliases: ["/cashondelivery", "/features/cod-cash-on-delivery-courier-services"] },
  { path: "/platform/serviceable-pincodes", element: <ServiceablePincodes />, aliases: ["/serviceablepincode", "/features/serviceable-pin-codes"] },
  { path: "/platform/api-integration", element: <ApiIntegration />, aliases: ["/apiintegration", "/features/api-integeration"] },
  { path: "/platform/multiple-pickup", element: <MultiplePickup />, aliases: ["/multiplepickup", "/features/multiple-pick-up-locations"] },
  { path: "/platform/print-shipping-labels", element: <PrintShipping />, aliases: ["/printshipping", "/features/print-courier-labels"] },
  { path: "/platform/email-sms-notification", element: <EmailSms />, aliases: ["/emailsms", "/features/email-sms-notification"] },
  { path: "/platform/amazon-self-ship", element: <AmazonSelfShip />, aliases: ["/amazonselfship", "/amazon-self-ship"] },
  { path: "/platform/all-features", element: <AllFeatures />, aliases: ["/allfeatures", "/features"] },
  { path: "/partners/carrier-integrations", element: <CarrierIntegrations />, aliases: ["/carrierintegration", "/carrier-integrations"] },
  { path: "/partners/channel-integrations", element: <ChannelIntegrations />, aliases: ["/channelintegration", "/channel-integrations"] },
  { path: "/partners/become-a-partner", element: <BecomeAPartner />, aliases: ["/becomeapartner", "/partners"] },
  { path: "/resources/shipping-rate-calculator", element: <ShippingRateCalculator />, aliases: ["/shippingratecalculator", "/shipping-rate-calculator"] },
  { path: "/resources/volumetric-weight-calculator", element: <VolumetricCalculator />, aliases: ["/volumetric", "/volumetric-weight-calculator"] },
  { path: "/resources/free-ecommerce-tools", element: <FreeEcommerceTools />, aliases: ["/freeecommercetools", "/tools"] },
  { path: "/resources/knowledge-base", element: <KnowledgeBase />, aliases: ["/knowledgebase"] },
  { path: "/resources/developers", element: <Developers />, aliases: ["/developers"] },
  { path: "/resources/blog", element: <Blog />, aliases: ["/blog"] },
  { path: "/resources/encyclopedia", element: <Encyclopedia />, aliases: ["/encyclopedia"] },
  { path: "/resources/ebooks", element: <Ebook />, aliases: ["/ebook", "/ebooks"] },
  { path: "/resources/videos-and-podcasts", element: <VideoAudioPodcast />, aliases: ["/videoaudio", "/podcasts"] },
  { path: "/resources/faq", element: <Faq />, aliases: ["/faq"] },
  { path: "/services/doorstep-delivery", element: <DoorstepDelivery />, aliases: ["/doorstepdelivery"] },
  { path: "/services/same-day-delivery", element: <SameDayDelivery />, aliases: ["/samedaydelivery"] },
  { path: "/services/next-day-delivery", element: <NextDay />, aliases: ["/nextday"] },
  { path: "/services/drone", element: <Drone />, aliases: ["/drone"] },
  { path: "/services/medical-courier", element: <MedicalCourier />, aliases: ["/medicalcourier"] },
  { path: "/services/sports-courier", element: <SportsCourier />, aliases: ["/sportscourier"] },
  { path: "/services/auto-parts-delivery", element: <AutoParts />, aliases: ["/autoparts"] },
  { path: "/services/toys-courier", element: <ToysCourier />, aliases: ["/toyscourier"] },
  { path: "/services/computer-courier", element: <ComputerCourier />, aliases: ["/computercourier"] },
  { path: "/services/food-and-beverages", element: <FoodBeverages />, aliases: ["/foodbeverages"] },
  { path: "/services/fashion-courier", element: <FashionCourier />, aliases: ["/fashioncourier"] },
  { path: "/quick-services/document-delivery", element: <DocumentDelivery />, aliases: ["/documentdelivery"] },
  { path: "/quick-services/laptop-delivery", element: <LaptopDelivery />, aliases: ["/laptopdelivery"] },
  { path: "/top-locations/delhi", element: <DelhiCourier />, aliases: ["/courierindelhi"] },
  { path: "/top-locations/gurgaon", element: <GurgaonCourier />, aliases: ["/courieringurgoan"] },
  { path: "/top-locations/mumbai", element: <MumbaiCourier />, aliases: ["/courierinmumbai"] },
  { path: "/top-locations/bangalore", element: <BangaloreCourier />, aliases: ["/courierinbangalore"] },
  { path: "/top-locations/ahmedabad", element: <AhmedabadCourier />, aliases: ["/courierinahmedabad"] },
  { path: "/shiprocketx/channel-integrations", element: <XChannelIntegrations />, aliases: ["/channel-integration"] },
  { path: "/shiprocketx/prohibited-items", element: <XProhibited />, aliases: ["/prohibited", "/x/prohibited-items"] },
  { path: "/shiprocketx/blog", element: <XBlog />, aliases: ["/x/blog", "/blog/category/shiprocket-x"] },
  { path: "/shiprocketx/integration-guide", element: <XIntegration />, aliases: ["/x/integration", "/x/guides/how-to-integrate-marketplace-ecommerce-store"] },
  { path: "/shiprocketx/getting-started", element: <XGettingStarted />, aliases: ["/x/get-started", "/x/guides/how-to-get-started"] },
  { path: "/shiprocketx/terms", element: <XTerms />, aliases: ["/x/terms"] },
  { path: "/shiprocketx/india-to-uk", element: <IndiaToUk />, aliases: ["/india-to-uk"] },
  { path: "/shiprocketx/india-to-russia", element: <IndiaToRussia />, aliases: ["/india-to-russia"] },
  { path: "/shiprocketx/india-to-canada", element: <IndiaToCanada />, aliases: ["/india-to-canada"] },
  { path: "/shiprocketx/india-to-usa", element: <IndiaToRussia />, aliases: ["/india-to-russia"] },
    { path: "/shiprocketx/india-to-australia", element: <IndiaToRussia />, aliases: ["/india-to-russia"] },
      { path: "/shiprocketx/india-to-germany", element: <IndiaToRussia />, aliases: ["/india-to-russia"] },
  { path: "/pricing", element: <Pricing />, aliases: [] },
  { path: "/track-order", element: <TrackOrder />, aliases: ["/track"] },
  { path: "/investors", element: <Investors />, aliases: [] },
  { path: "/cargo-rate-calculator", element: <CargoRateCalculator />, aliases: ["/cargoratecalculator"] },
  { path: "/track-cargo", element: <TrackCargo />, aliases: ["/trackcargo"] },
  { path: "/quick-blog", element: <QuickBlog />, aliases: ["/quickblog"] },
  { path: "/fulfillment/solutions", element: <ShiprocketFulfillmentSolutionsPage />, aliases: ["/fulfillment-solutions"] },
  { path: "/fulfillment/rush", element: <SrocketFulfillmentRushPagehip />, aliases: ["/fulfillment-rush"] },
  { path: "/fulfillment/network", element: <ShiprocketFulfillmentNetworkPage />, aliases: ["/fulfillment-network"] },
];
