import Button from "./UI/Button";

export default function Hero() {
  return (
    <section className="bg-blue-600 text-white py-24 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h1 className="text-5xl font-bold leading-tight">
            AI Recruiting. Reinvented.
          </h1>
          <p className="mt-4 text-lg text-blue-100 max-w-xl">
            Smart Card 2.0, AI Resume Parsing, and Intelligent Matching — all in
            one platform.
          </p>

          <div className="mt-6 flex gap-4">
            <Button variant="primary">Start Free Trial</Button>
            <Button variant="outline">Request Demo</Button>
          </div>
        </div>

        <div className="flex-1">
          <img
            src="/assets/hero-dashboard.png"
            alt="Dashboard"
            className="rounded-xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
