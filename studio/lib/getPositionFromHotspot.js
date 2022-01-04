export default function getPositionFromHotspot(hotspot) {
  if (!hotspot || !hotspot.x || !hotspot.y) return 'center';

  return `${hotspot.x * 100}% ${hotspot.y * 100}%`;
}
