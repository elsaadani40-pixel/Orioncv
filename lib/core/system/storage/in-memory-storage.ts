import { StorageProvider } from "./storage-provider";

export class InMemoryStorage implements StorageProvider {
  private store = new Map<string, any>();

  async save(key: string, value: any): Promise<void> {
    this.store.set(key, value);
  }

  async get(key: string): Promise<any> {
    return this.store.get(key);
  }
}
