import { StorageProvider } from "./storage/storage-provider";
import { InMemoryStorage } from "./storage/in-memory-storage";

export type TraceRecord = {
  requestId: string;
  userId: string;
  status: "success" | "failed";
  steps: any[];
  createdAt: string;
};

export class TraceStore {
  private static storage: StorageProvider = new InMemoryStorage();
  private static requestIds: Set<string> = new Set();

  static async save(trace: TraceRecord): Promise<void> {
    await this.storage.save(`trace:${trace.requestId}`, trace);
    this.requestIds.add(trace.requestId);
  }

  static async get(requestId: string): Promise<TraceRecord | null> {
    return await this.storage.get(`trace:${requestId}`);
  }

  static async getAll(): Promise<TraceRecord[]> {
    const allTraces: TraceRecord[] = [];
    for (const id of this.requestIds) {
      const record = await this.get(id);
      if (record) allTraces.push(record);
    }
    return allTraces.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
}
