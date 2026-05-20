export interface Stream {
  uniqueId?: string;

  serverId?: string;

  serverName?: string;
  id: string;

  name: string;

  vhost: string;

  app: string;

  tcUrl?: string;

  url?: string;

  live_ms?: number;

  clients: number;

  frames?: number;

  send_bytes?: number;

  recv_bytes?: number;

  kbps?: {
    recv_30s?: number;

    send_30s?: number;
  };

  publish?: {
    active?: boolean;

    cid?: string;
  };

  video?: {
    codec?: string;

    profile?: string;

    level?: string;

    width?: number;

    height?: number;
  };

  audio?: {
    codec?: string;

    sample_rate?: number;

    channel?: number;

    profile?: string;
  };
}

export interface StreamsResponse {
  code: number;

  server: string;

  service: string;

  pid: string;

  streams: Stream[];
}