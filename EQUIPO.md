# Cómo producir un video (equipo)

## Lo que necesitas
- Tu computadora (Mac o Linux): git, Python 3 con `numpy` y `scipy`, Node 20, ssh y rsync. Claude Code.
- Un servidor de render propio: Ubuntu 24.04, acceso root por llave SSH, 8 GB de RAM o más y unos 5 GB libres. No uses un servidor que mueva dinero o tenga servicios en producción.
- Pedir al responsable del canal, por privado: la API key de ElevenLabs, el voice ID y, si vas a subir videos, acceso a YouTube Studio. Nada de eso está en este repo.

## Instalación (una vez)
```bash
git clone https://github.com/Blockchainpreneur/openhedge-video-factory.git
cd openhedge-video-factory
cp .env.example .env        # llena QV_BOX, QV_REPO y ELEVENLABS_VOICE_ID
source .env
mkdir -p ~/.config/secrets  # y dentro, elevenlabs.env con: ELEVENLABS_API_KEY=...
(cd remotion && npm ci)
bash server/setup.sh        # instala el servidor: render, sonidos, música, fuentes y logos
npx skills add remotion-dev/skills   # skill oficial de Remotion (opcional)
```

## Cada video
Abre Claude Code dentro de la carpeta (`source .env` antes) y pide, por ejemplo:
> Crea un video nuevo a partir de este link, siguiendo la skill video-pipeline.

El skill lleva el orden completo: título y miniatura, investigación, guion, voz, escenas, sonido, render y revisión.
- **Antes del render** la comprobación `gate.py` bloquea si falta el logo de algo que se nombra o si una pantalla está saturada. No se salta.
- El motor que se copia para un video nuevo es `remotion/src/videos/full15`. El ejemplo completo de textos y experimento está en `queue/items/Do-BEvpP0cc/v1`.
- Ese ejemplo es anterior a la regla de logos: `gate.py` lo marca como fallido (dibuja un robot donde debía ir el logo de Claude). No lo copies así.
- Las capturas de papers de ese ejemplo son imágenes en blanco: cada video junta las suyas.
- La subida a YouTube (`upload/`) usa Chrome en Mac.

## Cuidado
- Las cifras de la cuenta pública de `brand/openhedge.md` se vuelven a comprobar antes de cada video.
- Las siluetas y la marca son de OpenHedge.
- La voz clonada solo se usa en videos aprobados del canal.
