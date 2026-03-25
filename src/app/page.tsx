import Navbar from "@/components/Navbar";
import Body from "@/components/Body";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Top Content */}
      <div className="flex-1 w-full flex flex-col gap-[18px] px-[24px] pt-[36px]">
        <Navbar />
        <Body />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
