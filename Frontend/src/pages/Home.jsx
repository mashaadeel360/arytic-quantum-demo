import Hero from "../components/Hero";
import SmartCard from "../components/SmartCard";
import ResumeParser from "../components/ResumeParser";
import GoogleMapComponent from "../components/GoogleMap";

export default function Home() {
  return (
    <>
      <Hero />

      <div className="py-20">
        <SmartCard
          name="James Anderson"
          score={98}
          skills={["Angular", "Web API", "Azure"]}
        />
      </div>

      <ResumeParser />

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Our Location</h2>
          <GoogleMapComponent />
        </div>
      </section>
    </>
  );
}
