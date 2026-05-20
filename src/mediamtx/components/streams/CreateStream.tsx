"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Plus, CircleMinus, X } from "lucide-react";
import { useCreateStream } from "@/src/mediamtx/hooks/api/useCreateStream";

type StreamInput = {
  id: string;
  type: string;
  video: string;
  url: string;
  remarks: string;
};

const videoPaths: string[] = [
  "/media/rtmp/1080i50.mp4",
  "/media/rtmp/1080p50.mp4",
  "/media/rtmp/720p59_94.mp4",
  "/media/rtmp/1080p60.mp4",
  "/media/rtmp/1080i59_94.mp4",
  "/media/rtmp/1080p59_94.mp4",
  "/media/rtmp/720p50.mp4",
  "/media/rtmp/720p60.mp4",
];

const generateStreamName = () => crypto.randomUUID();

export default function CreateStreamModal() {
  const [open, setOpen] = useState(false);
  const { mutateAsync: createStreamAsync, isPending } = useCreateStream();
  const [count, setCount] = useState<number>(0);

  const [inputs, setInputs] = useState<StreamInput[]>([
    { id: crypto.randomUUID(), type: "", video: "", url: "", remarks: "" },
  ]);

  const handleAddInput = () => {
    if (!count || count <= 0) {
      toast.error("Enter valid count");
      return;
    }

    const newInputs = Array.from({ length: count }).map(() => ({
      id: crypto.randomUUID(),
      type: "",
      video: "",
      url: "",
      remarks: "",
    }));

    setInputs((prev) => [...prev, ...newInputs]);
    setCount(0);
  };

  const handleRemoveInput = (id: string) => {
    setInputs((prev) => prev.filter((i) => i.id !== id));
  };

  const handleChange = (
    id: string,
    field: keyof StreamInput,
    value: string
  ) => {
    setInputs((prev) =>
      prev.map((i) => (i.id === id ? { ...i, [field]: value } : i))
    );
  };

  const validateInputs = () => {
    for (let i = 0; i < inputs.length; i++) {
      const input = inputs[i];
      const row = i + 1;

      const isEmpty =
        !input.type &&
        !input.video &&
        !input.url.trim() &&
        !input.remarks.trim();

      if (isEmpty) {
        toast.error(`Row ${row}: Empty row not allowed`);
        return false;
      }

      if (!input.type) {
        toast.error(`Row ${row}: Select protocol`);
        return false;
      }

      if (input.type === "RTMP") {
        if (!input.video) return toast.error(`Row ${row}: Select video`), false;
        if (!input.url.startsWith("rtmp://"))
          return toast.error(`Row ${row}: Invalid RTMP URL`), false;
      }

      if (input.type === "SRT") {
        if (!input.video) return toast.error(`Row ${row}: Select video`), false;
        if (!input.url.startsWith("srt://"))
          return toast.error(`Row ${row}: Invalid SRT URL`), false;
      }

      if (input.type === "RAW") {
        if (!input.url.includes("ffmpeg"))
          return toast.error(`Row ${row}: Invalid RAW command`), false;
      }
    }

    return true;
  };

  const handleCreate = async () => {
    if (!validateInputs()) return;

    const toastId = toast.loading("Creating streams...");

    try {
      const results = await Promise.allSettled(
        inputs.map((input) => {
          const uniqueStreamName = generateStreamName();

          let runOnInit = "";

          if (input.type === "RTMP") {
            runOnInit = `ffmpeg -re -stream_loop -1 -i ${input.video} -c copy -f flv ${input.url}`;
          }

          if (input.type === "SRT") {
            runOnInit = `ffmpeg -re -stream_loop -1 -i ${input.video} -c copy -f mpegts ${input.url}`;
          }

          if (input.type === "RAW") {
            runOnInit = input.url;
          }

          return createStreamAsync({
            uniqueName: uniqueStreamName,
            body: {
              source: "publisher",
              runOnInit: runOnInit,
            },
          });
        })
      );

      const failed = results.filter((r) => r.status === "rejected");

      if (failed.length > 0) {
        toast.error(`${failed.length} stream(s) failed`, { id: toastId });
      } else {
        toast.success("Streams Created Successfully", { id: toastId });
      }

      setOpen(false);
      setInputs([
        {
          id: crypto.randomUUID(),
          type: "",
          video: "",
          url: "",
          remarks: "",
        },
      ]);
    } catch (err) {
      console.error(err);
      toast.error("Failed to create streams", { id: toastId });
    }
  };

  return (
   <>
  {/* Trigger */}
  <button
    onClick={() => setOpen(true)}
    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 transition text-white rounded-lg text-sm font-medium"
  >
    Create Stream
  </button>

  {/* Modal */}
  {open && (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      
      <div className="w-full max-w-4xl bg-white dark:bg-[#081028] rounded-2xl shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-200 dark:border-slate-700">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Create MediaMTX Stream
          </h2>

          <button
            onClick={() => setOpen(false)}
            className="text-slate-500 hover:text-red-500 transition"
          >
            <X />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">

          {/* Count Section */}
          <div className="flex flex-col md:flex-row gap-3 mb-6">

            <input
              type="number"
              value={count === 0 ? "" : count}
              onChange={(e) => setCount(e.target.value === "" ? 0 : Number(e.target.value))}
              placeholder="1"
              className="w-full md:w-64 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-black dark:text-white outline-none"
            />

            <button
              onClick={handleAddInput}
              className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg flex items-center gap-2 transition"
            >
              <Plus size={16} /> Add Rows
            </button>
          </div>

          {/* Rows */}
          <div className={`space-y-4 ${isPending ? "pointer-events-none opacity-60" : ""}`}>
            {inputs.map((input) => (
              <div
                key={input.id}
                className="grid grid-cols-1 md:grid-cols-[120px_150px_1fr_1fr_40px] gap-3 items-center bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800"
              >

                {/* Type */}
                <select
                  value={input.type}
                  onChange={(e) =>
                    handleChange(input.id, "type", e.target.value)
                  }
                  className="h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white pl-3 pr-8 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,<svg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2229%22%20height=%2229%22%20viewBox=%220%200%2029%2029%22><path%20fill=%22%2394a3b8%22%20d=%22M7%2010l7%207%207-7z%22/></svg>')] bg-[length:20px_20px] bg-[position:right_8px_center] bg-no-repeat outline-none"
                >
                  <option value="">Protocol</option>
                  <option value="RTMP">RTMP</option>
                  <option value="SRT">SRT</option>
                  <option value="RAW">RAW</option>
                </select>

                {/* Video */}
                <select
                  value={input.video}
                  disabled={input.type === "RAW"}
                  onChange={(e) =>
                    handleChange(input.id, "video", e.target.value)
                  }
                  className="h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white pl-3 pr-8 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,<svg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2229%22%20height=%2229%22%20viewBox=%220%200%2029%2029%22><path%20fill=%22%2394a3b8%22%20d=%22M7%2010l7%207%207-7z%22/></svg>')] bg-[length:20px_20px] bg-[position:right_8px_center] bg-no-repeat disabled:opacity-50"
                >
                  <option value="">Video</option>
                  {videoPaths.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>

                {/* URL */}
                <input
                  value={input.url}
                  onChange={(e) =>
                    handleChange(input.id, "url", e.target.value)
                  }
                  placeholder="Stream URL / Command"
                  className="h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white outline-none min-w-45"
                />

                {/* Remarks */}
                <input
                  value={input.remarks}
                  onChange={(e) =>
                    handleChange(input.id, "remarks", e.target.value)
                  }
                  placeholder="Remarks"
                  className="h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white outline-none"
                />

                {/* Remove */}
                <button
                  onClick={() => handleRemoveInput(input.id)}
                  className="w-full h-10 flex items-center justify-center text-slate-400 hover:text-red-500 transition"
                >
                  <CircleMinus />
                </button>

              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t border-slate-200 dark:border-slate-700 px-6 py-4 bg-slate-50 dark:bg-[#070c1a]">

          <button
            onClick={() => setOpen(false)}
            className="px-5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleCreate}
            disabled={isPending}
            className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition disabled:opacity-60"
          >
            {isPending ? "Creating..." : "Create Streams"}
          </button>

        </div>
      </div>
    </div>
  )}
</>
  );
}