# FLUX plugin

Independent model plugin (`generation-flux`) for local FLUX 3 Image Klein and the
BFL `flux-3-image-klein` API model. The local runtime expects
`flux3_image_klein_sd_int8_convrot.safetensors`, the
`qwen3vl_4b_int8_convrot.safetensors` encoder and the shared
`flux2-vae.safetensors` VAE. Requires `generation-backend`. The editor owns
model management; this package owns model metadata and generation adapters.

Build from the matching editor checkout:
`npm run template:pack -- vendor/medot-plugin-flux`.

See `docs/model-plugins.md` in the host for backend builds and installation.
