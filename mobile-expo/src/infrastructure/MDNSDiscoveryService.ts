import Zeroconf from "react-native-zeroconf";
import { DiscoveredServer, IDiscoveryService } from "../domain/interfaces/IDiscoveryService";

export class MDNSDiscoveryService implements IDiscoveryService {
  private zeroconf: Zeroconf;
  private isScanning = false;

  constructor() {
    this.zeroconf = new Zeroconf();
  }

  async startDiscovery(): Promise<void> {
    if (this.isScanning) return;
    this.isScanning = true;

    this.zeroconf.scan(
      "marcel",
      "tcp",
      "local."
    );
  }

  async stopDiscovery(): Promise<void> {
    if (!this.isScanning) return;
    this.zeroconf.stop();
    this.isScanning = false;
  }

  onServerDiscovered(callback: (servers: DiscoveredServer[]) => void): void {
    const servers: Map<string, DiscoveredServer> = new Map();

    this.zeroconf.on("resolved", (service) => {
      const address = service.addresses?.[0] || service.host;
      const port = service.port;
      
      const server: DiscoveredServer = {
        name: service.name,
        host: service.host,
        port: port,
        address: address,
        url: `http://${address}:${port}`,
      };

      servers.set(service.name, server);
      callback(Array.from(servers.values()));
    });

    this.zeroconf.on("remove", (name) => {
      servers.delete(name);
      callback(Array.from(servers.values()));
    });
  }
}