import SiteHeader from "../components/Layout/SiteHeader";
import SiteFooter from "../components/Layout/SiteFooter";

export default function NotFound() {
  return (
    <div>
      <SiteHeader />
      <main className="not-found">
        <h1>Page not found</h1>
        <p>This address does not match any page.</p>
        <a href="/">Go to the home page</a>
      </main>
      <SiteFooter />
    </div>
  );
}
