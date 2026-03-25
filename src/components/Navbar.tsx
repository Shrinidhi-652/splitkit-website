import Image from "next/image";

export default function Navbar() {
  return (
    <header className="flex justify-center cursor-pointer">
      <div className="flex items-center gap-[8px]">
        <Image
          src="/logo.png"
          alt="Splitkit logo"
          width={36}
          height={36}
          priority
        />
        <span
          className="tracking-tight"
          style={{
            fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: "24px",
            fontWeight: 500,
            lineHeight: "100%",
          }}
        >
          Splitkit
        </span>
      </div>
    </header>
  );
}
