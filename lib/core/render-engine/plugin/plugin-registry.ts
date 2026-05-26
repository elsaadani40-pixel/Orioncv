import { TemplatePlugin, PluginRegistry } from '../contracts/plugin.contract';

class PluginRegistryImpl implements PluginRegistry {
  private plugins: Map<string, TemplatePlugin> = new Map();

  register(plugin: TemplatePlugin): void {
    if (this.plugins.has(plugin.id)) {
      console.warn(`Plugin ${plugin.id} already registered, overwriting.`);
    }
    this.plugins.set(plugin.id, plugin);
  }

  get(id: string): TemplatePlugin | undefined {
    return this.plugins.get(id);
  }

  list(): TemplatePlugin[] {
    return Array.from(this.plugins.values());
  }
}

export const pluginRegistry = new PluginRegistryImpl();
