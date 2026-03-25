export default function FeatureItem({ title, desc, icon }: any) {
  return (
    <div
      className="
        flex flex-col items-center text-center
        lg:flex-row lg:items-start lg:text-left
        gap-[16px] lg:gap-[16px]
      "
    >
      {/* Icon */}
      <div
        className="
          w-[40px] h-[40px]
          rounded-[10px]
          bg-gray-200
          flex items-center justify-center
          shrink-0
        "
      >
        {icon}
      </div>

      {/* Text */}
      <div className="flex flex-col gap-[8px]">
        <h3 className="text-h3-bold">{title}</h3>
        <p className="text-body text-gray-500">{desc}</p>
      </div>
    </div>
  );
}
