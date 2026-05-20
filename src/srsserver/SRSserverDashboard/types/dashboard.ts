export interface SummaryResponse {
  code: number;
  server: string;
  service: string;
  pid: string;
  data: {
    ok: boolean;
    now_ms: number;

    self: {
      version: string;
      pid: number;
      ppid: number;
      argv: string;
      cwd: string;
      mem_kbyte: number;
      mem_percent: number;
      cpu_percent: number;
      srs_uptime: number;
    };

    system: {
      cpu_percent: number;

      disk_read_KBps: number;
      disk_write_KBps: number;
      disk_busy_percent: number;

      mem_ram_kbyte: number;
      mem_ram_percent: number;

      mem_swap_kbyte: number;
      mem_swap_percent: number;

      cpus: number;
      cpus_online: number;

      uptime: number;

      ilde_time: number;

      load_1m: number;
      load_5m: number;
      load_15m: number;

      net_sample_time: number;

      net_recv_bytes: number;
      net_send_bytes: number;

      net_recvi_bytes: number;
      net_sendi_bytes: number;

      srs_sample_time: number;

      srs_recv_bytes: number;
      srs_send_bytes: number;

      conn_sys: number;
      conn_sys_et: number;
      conn_sys_tw: number;
      conn_sys_udp: number;

      conn_srs: number;
    };
  };
}

export interface SystemStatsResponse {
  code: number;
  server: string;
  service: string;
  pid: string;

  data: {
    ok: boolean;

    sample_time: number;

    percent: number;

    user: number;
    nice: number;
    sys: number;
    idle: number;
    iowait: number;
    irq: number;
    softirq: number;
    steal: number;
    guest: number;
  };
}