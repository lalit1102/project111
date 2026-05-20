import type { MediaMTXPath, MediaMTXStream } from "../types/mediamtx";

export function mapMediaMTXPathToStream(item: MediaMTXPath): MediaMTXStream {
  return {
    id: item.name,
    name: item.name,

    protocol: (item as any)?.type || "unknown",

    clients: item.readers?.length || 0,

    bitrate: (item.bytesReceived || 0) + (item.bytesSent || 0),

    status: item.ready ? "online" : "offline",
  };
}
