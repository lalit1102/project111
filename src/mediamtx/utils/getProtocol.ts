export const getProtocol = (item: any): "RTMP" | "SRT" | "RAW" | "WAITING" | "UNKNOWN" => {
  const cmd = item?.runOnInit;
  if (!cmd || cmd.trim() === "") return "WAITING";
  
  const lowerCmd = cmd.toLowerCase();
  if (lowerCmd.includes("rtmp://") || lowerCmd.includes("-f flv")) return "RTMP";
  if (lowerCmd.includes("srt://") || lowerCmd.includes("-f mpegts") || lowerCmd.includes("tsformat")) return "SRT";
  if (item?.sourceType?.toLowerCase() === "raw" || lowerCmd.includes("ffmpeg") || lowerCmd.includes("-vcodec")) return "RAW";
  
  return "UNKNOWN";
};