export default function Footer() {
  return (
    <footer className="w-full border-t border-[#EBEBEB] bg-white py-4">
      <div className="max-w-[1024px] mx-auto px-4">
        {/* Desktop */}
        <div className="hidden md:flex items-center justify-center gap-6">
          <FooterItem text="Privacy Policy" />
          <Dot />
          <FooterItem text="Terms & Conditions" />
          <Dot />
          <FooterItem text="© 2026 SplitKit. All rights reserved." />
        </div>

        {/* Mobile */}
        <div className="md:hidden flex flex-col items-center gap-2 text-center">
          <FooterItem text="Privacy Policy" />
          <FooterItem text="Terms & Conditions" />
          <FooterItem text="© 2026 SplitKit. All rights reserved." />
        </div>
      </div>
    </footer>
  );
}

function FooterItem({ text }: { text: string }) {
  return (
    <span className="text-[13px] font-medium uppercase text-[#666666] tracking-wide">
      {text}
    </span>
  );
}

function Dot() {
  return <div className="w-1.5 h-1.5 rounded-full bg-[#666666]" />;
}
