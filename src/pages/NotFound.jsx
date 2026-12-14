import Button from "../components/Button";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page not found — Jude Eze");
  return (
    <section className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section-lg flex flex-col items-start gap-gutter-lg">
      <span className="font-label text-label-md uppercase tracking-widest text-primary tabular-nums">404</span>
      <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
        This page doesn&rsquo;t exist.
      </h1>
      <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
        The link may be broken, or the page may have moved.
      </p>
      <Button to="/" icon="arrow_forward">
        Back Home
      </Button>
    </section>
  );
}
