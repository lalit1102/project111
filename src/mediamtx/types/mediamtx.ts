

export type MediaMTXReader = {
  id: string;
};

export type MediaMTXPath = {
  name: string;
  ready: boolean;

  readers?: MediaMTXReader[];

  bytesReceived?: number;
  bytesSent?: number;

  source?: {
    type?: string; // rtmp / rtsp / srt / webrtc
  };
  conf?: Record<string, any>;
};

export type MediaMTXPathsResponse = {
  itemCount: number;
  pageCount: number;
  items: MediaMTXPath[];
};



export type MediaMTXStreamStatus = "online" | "offline";

export type MediaMTXProtocol = "RTMP" | "SRT" | "RAW" | "UNKNOWN";


export type MediaMTXStream = {
  id: string; // derived from name
  name: string;

  protocol: MediaMTXProtocol;

  clients: number;

  bitrate: number;

  status: MediaMTXStreamStatus;
};

// API Request/Response Payloads
export type CreatePathPayload = {
  name: string;
  source?: string;
  sourceProtocol?: string;
  sourceOnDemand?: boolean;
  sourceOnDemandStartTimeout?: string;
  sourceOnDemandCloseAfter?: string;
  maxReaders?: number;
  record?: boolean;
  recordPath?: string;
  recordFormat?: string;
  [key: string]: unknown;
};

export type EditPathPayload = Partial<CreatePathPayload>;