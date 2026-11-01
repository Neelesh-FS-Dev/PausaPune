import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <section className="section">
      <div className="w-layout-blockcontainer page_container w-container">
        <div className="content">
          <h1 stagger-page="letter" className="display-2">Page not found</h1>
          <p className="p1">That page does not exist. Try the menu, or head back home.</p>
          <Link to="/" className="b1">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
