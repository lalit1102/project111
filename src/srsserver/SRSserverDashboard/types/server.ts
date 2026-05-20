export interface ServerConfig {
  id: string;

  name: string;

  baseUrl: string;

  enabled: boolean;
}

export interface ServerSelectionState {
  servers: ServerConfig[];

  selectedServerIds: string[];

  toggleServer: (
    serverId: string
  ) => void;

  selectAllServers: () => void;

  clearServerSelection: () => void;

  getSelectedServers: () => ServerConfig[];
}