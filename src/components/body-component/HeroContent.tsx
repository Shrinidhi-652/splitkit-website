import HeroText from "./HeroText";
import HeroButtons from "@/components/Buttons";
import FeaturesList from "./FeaturesList";

export default function HeroSection() {
  return (
    <section className="w-full flex justify-center px-4 my-12">
      <div className="w-full max-w-[1024px]">
        {/* DESKTOP */}
        <div className="hidden lg:grid grid-cols-2 gap-48 items-start">
          <div className="flex flex-col gap-[48px]">
            <HeroText />
            <HeroButtons />
          </div>

          <FeaturesList />
        </div>

        {/* MOBILE */}
        <div className="lg:hidden flex flex-col items-center text-center gap-[50px]">
          <div className="w-full flex flex-col justify-center items-center gap-[32px]">
            <HeroText />
            <div className="w-full flex justify-center lg:justify-start">
              <HeroButtons />
            </div>
          </div>

          <div className=" w-full flex flex-col gap-[32px]">
            <FeaturesList />
          </div>
        </div>
      </div>
    </section>
  );
}
