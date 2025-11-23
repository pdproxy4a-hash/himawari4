function buildTileUrl(level, x, y, time) {
  const template =
    process.env.NEXT_PUBLIC_TILE_URL_TEMPLATE ||
    "https://himawari8.nict.go.jp/img/D531106/{level}d/550/{time}/{x}_{y}.png";

  const actualUrl = template
    .replace("{level}", level)
    .replace("{x}", x)
    .replace("{y}", y)
    .replace("{time}", time);

  return `/api/proxy?url=${encodeURIComponent(actualUrl)}`;
}
