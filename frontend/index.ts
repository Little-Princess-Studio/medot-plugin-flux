import { pluginRegistry } from '@core/plugins/core/PluginRegistry';
import { FLUX_MODEL_CONTRIBUTIONS } from './modelContributions';
import { registerGenerationAdapters } from '@core/modelManagement/generationRegistry';

export default async function registerFluxPlugin(): Promise<boolean> {
  const registered = await pluginRegistry.register({
    id: 'generation-flux', name: 'FLUX', version: '0.1.0', author: 'Medot Team',
    category: 'custom', contributes: { models: [...FLUX_MODEL_CONTRIBUTIONS] }
  }, new Map(), new Map());
  if (registered) registerGenerationAdapters('generation-flux', [
    { id: 'flux-local', provider: 'comfyui', model: 'flux3_image_klein_sd_int8_convrot.safetensors', defaultForProvider: true, sizes: ['512x512', '1024x1024'], referenceCount: 4, warmup: 'fluxKlein' },
    { id: 'flux-cloud', provider: 'bfl', model: 'flux-3-image-klein', defaultForProvider: true, sizes: ['1024x1024'], referenceCount: 1 }
  ]);
  return registered;
}
