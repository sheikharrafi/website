import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-20 flex items-center justify-center min-h-[60vh]">
      <div className="section-container text-center">
        <p className="text-primary text-6xl sm:text-8xl font-bold mb-4">404</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4">
          Page not found
        </h1>
        <p className="text-text-muted text-base sm:text-lg mb-8 max-w-md mx-auto">
          Sorry, the page you are looking for doesn&apos;t exist or has been
          moved.
        </p>
        <Link href="/" className="btn-base btn-primary text-sm sm:text-base">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
