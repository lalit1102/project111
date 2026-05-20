"use client";

interface Props {
  publisherId: string;
  ipAddress: string;
  publishStatus: string;
  publishTime: string;
}

export default function PublisherDetails({
  publisherId,
  ipAddress,
  publishStatus,
  publishTime,
}: Props) {
  const isActive =
    publishStatus === "Publishing";

  return (
    <div className="bg-white dark:bg-[#081028] border border-slate-200 dark:border-slate-800 rounded-3xl p-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold">
            Publisher Details
          </h2>

          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Current stream publisher information
          </p>
        </div>

        <div
          className={`px-4 py-2 rounded-2xl text-sm font-semibold ${
            isActive
              ? "bg-emerald-500/20 text-emerald-400"
              : "bg-red-500/20 text-red-400"
          }`}
        >
          {isActive
            ? "ACTIVE"
            : "OFFLINE"}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-6">
        <div className="bg-slate-100 dark:bg-slate-900/40 rounded-2xl p-4">
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Publisher ID
          </p>

          <p className="mt-2 font-semibold break-all">
            {publisherId}
          </p>
        </div>

        <div className="bg-slate-100 dark:bg-slate-900/40 rounded-2xl p-4">
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            IP Address
          </p>

          <p className="mt-2 font-semibold text-cyan-400 break-all">
            {ipAddress}
          </p>
        </div>

        <div className="bg-slate-100 dark:bg-slate-900/40 rounded-2xl p-4">
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Publish Status
          </p>

          <p className="mt-2 font-semibold">
            {publishStatus}
          </p>
        </div>

        <div className="bg-slate-100 dark:bg-slate-900/40 rounded-2xl p-4">
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Publish Time
          </p>

          <p className="mt-2 font-semibold break-all">
            {publishTime}
          </p>
        </div>
      </div>
    </div>
  );
}