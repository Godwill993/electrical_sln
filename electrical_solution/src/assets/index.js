const modules = import.meta.glob(['./*.jpeg', './*.jpg'], {
  eager: true,
  query: '?url',
  import: 'default'
});

export const LOGO_URL = Object.entries(modules).find(([path]) =>
  path.toLowerCase().endsWith('/logo.jpeg')
)?.[1];

const SERVICE_IMAGE_FILES = {
  'cctv-surveillance': 'camera.jpeg',
  'electric-gates': 'electricGate.jpeg',
  'electrical-repairs': 'electrical repairs.jpeg',
  'generator-power': 'generator.jpeg',
  'house-wiring': 'houseWire.jpeg',
  'industrial-board-appliance-repair': 'electric motor.jpeg',
  'lightning-surge-protection': 'surge protection.jpeg',
  'lifts-elevators': 'elavator.jpg',
  'air-conditioning': 'WhatsApp Image 2026-11-22 at 12.45.36 PM.jpeg',
  'emergency-troubleshooting': 'electrical repairs.jpeg'
};

const serviceImages = Object.fromEntries(
  Object.entries(modules).map(([path, url]) => [path.split('/').pop(), url])
);

const serviceImageNames = new Set(Object.values(SERVICE_IMAGE_FILES));
const nonFieldImageNames = new Set(['logo.jpeg', 'WhatsApp Image 2026-11-22 at 12.57.32 PM.jpeg']);

export const LOCAL_ASSET_URLS = Object.entries(modules)
  .filter(([path]) => {
    const fileName = path.split('/').pop();
    return !nonFieldImageNames.has(fileName) && !serviceImageNames.has(fileName);
  })
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, url]) => url);

export function getLocalAsset(index = 0) {
  if (LOCAL_ASSET_URLS.length === 0) return LOGO_URL;
  return LOCAL_ASSET_URLS[Math.abs(Number(index) || 0) % LOCAL_ASSET_URLS.length];
}

export function getServiceImage(serviceId) {
  const fileName = SERVICE_IMAGE_FILES[serviceId];
  return fileName ? serviceImages[fileName] || null : null;
}
