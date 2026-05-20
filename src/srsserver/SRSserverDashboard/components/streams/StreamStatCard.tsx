interface Props {
  title: string;
  value: string | number;
  subtitle?: string;
}

export default function StreamStatCard({
  title,
  value,
  subtitle,
}: Props) {
  return (
    <div className="bg-white dark:bg-[#081028] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 hover:border-cyan-500 transition-all duration-300">
      <p className="text-slate-500 dark:text-slate-400 text-sm">
        {title}
      </p>

      <h2 className="text-2xl md:text-3xl font-bold mt-3 break-all">
        {value}
      </h2>

      {subtitle && (
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-3">
          {subtitle}
        </p>
      )}
    </div>
  );
}