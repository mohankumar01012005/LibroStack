import type { ReactNode } from "react";

interface Props {
  title: string;

  value: string | number;

  icon: ReactNode;

  gradient: string;
}

const StatsCard = ({
  title,
  value,
  icon,
  gradient,
}: Props) => {
  return (
    <div
      className={`
        relative overflow-hidden
        rounded-[28px]
        p-6
        text-white
        shadow-xl
        ${gradient}
      `}
    >
      {/* Glow */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/80 text-sm font-medium">
              {title}
            </p>

            <h3 className="text-4xl font-bold mt-3">
              {value}
            </h3>
          </div>

          <div
            className="
              w-14 h-14
              rounded-2xl
              bg-white/10
              backdrop-blur-md
              flex items-center justify-center
            "
          >
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;