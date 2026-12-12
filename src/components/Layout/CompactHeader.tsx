import PrimaryHeader from "./PrimaryHeader";

/** Inner-page header: the same navbar as the home page, pinned while scrolling. */
export default function CompactHeader() {
  return <PrimaryHeader sticky />;
}
