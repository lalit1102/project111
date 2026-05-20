interface MetricCardProps {
  title: string;

  value:
    | string
    | number;

  subtitle?: string;

  icon?: React.ReactNode;
  iconClassName?: string;
}

export default function MetricCard({
  title,
  value,
  subtitle,
  icon,
  iconClassName = "bg-cyan-500/10 text-cyan-500",
}: MetricCardProps) {
  return (
    <div
      className="
        rounded-3xl
        border
        border-slate-200
        dark:border-slate-800
        bg-white
        dark:bg-[#081028]
        p-6
        transition-all
        hover:border-cyan-500
        hover:shadow-lg
        hover:shadow-cyan-500/5
      "
    >
      {/* TOP */}

      <div className="flex items-start justify-between">
        <div>
          <p
            className="
              text-sm
              text-slate-500
              dark:text-slate-400
            "
          >
            {title}
          </p>

          <h2
            className="
              mt-3
              text-3xl
              font-bold
              text-slate-900
              dark:text-white
            "
          >
            {value}
          </h2>
        </div>

        {icon && (
          <div
            className={`
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-2xl
              ${iconClassName}
            `}
          >
            {icon}
          </div>
        )}
      </div>

      {/* BOTTOM */}

      {subtitle && (
        <p
          className="
            mt-4
            text-sm
            text-slate-500
            dark:text-slate-400
          "
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}