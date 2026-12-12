// import PrimaryHeader from "./PrimaryHeader";

// /** Inner-page header: the same navbar as the home page, pinned while scrolling. */
// export default function SiteHeader({
//   signupHref = "https://app-engage.shiprocket.in/auth/register?rel=Header",
// }: {
//   signupHref?: string;
// }) {
//   return <PrimaryHeader sticky signupHref={signupHref} />;
// }
import PrimaryHeader from "./PrimaryHeader";

export interface SiteHeaderProps {
  signupHref?: string;
}

/** Inner-page header: the same navbar as the home page, pinned while scrolling. */
export default function SiteHeader({
  signupHref = "/pages/login",
}: SiteHeaderProps) {
  return <PrimaryHeader sticky signupHref={signupHref} />;
}