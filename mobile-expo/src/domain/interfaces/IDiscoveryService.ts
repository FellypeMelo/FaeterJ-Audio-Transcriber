export interface DiscoveredServer {
  name: string;
  host: string;
  port: number;
  address: string;
  url: string;
}

export interface IDiscoveryService {
  startDiscovery(): Promise<void>;
  stopDiscovery(): Promise<void>;
  onServerDiscovered(callback: (servers: DiscoveredServer[]) => void): void;
}