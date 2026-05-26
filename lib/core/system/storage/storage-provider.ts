export interface StorageProvider {
  save(key: string, value: any): Promise<void>;
  get(key: string): Promise<any>;
}
