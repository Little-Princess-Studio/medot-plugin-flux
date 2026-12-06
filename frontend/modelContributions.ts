import type { ModelContribution } from '@core/modelManagement/contracts';

export const FLUX_MODEL_CONTRIBUTIONS: readonly ModelContribution[] = [
  { id: 'image.flux3.local', groupId: 'image.flux3', groupLabel: 'FLUX 3 Klein', localFamily: 'flux3', label: 'FLUX 3 Klein', precision: 'int8', capability: 'image', connection: 'comfyui', provider: 'comfyui', model: 'flux3_image_klein_sd_int8_convrot.safetensors', requiredFiles: ['flux3_image_klein_sd_int8_convrot.safetensors', 'qwen3vl_4b_int8_convrot.safetensors', 'flux2-vae.safetensors'], requiredNodes: ['UNETLoader', 'CLIPLoader', 'VAELoader', 'CLIPTextEncode', 'ConditioningZeroOut', 'ReferenceLatent', 'EmptyFlux2LatentImage', 'BasicScheduler', 'KSamplerSelect', 'RandomNoise', 'CFGGuider', 'SamplerCustomAdvanced', 'VAEDecode', 'SaveImage', 'ImageScale', 'LoadImage', 'VAEEncode', 'SplitSigmasDenoise'], execution: 'available' },
  { id: 'image.flux3.official', groupId: 'image.flux3', groupLabel: 'FLUX 3 Klein', label: 'FLUX 3 Klein', capability: 'image', connection: 'official-api', provider: 'bfl', model: 'flux-3-image-klein', execution: 'available', documentationUrl: 'https://docs.bfl.ai/quick_start/generating_images' }
];
