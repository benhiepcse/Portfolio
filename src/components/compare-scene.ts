// Lucian UX/UI Prompt #060 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#060
  var B = [[0, 250, 54], [48, 210, 40], [84, 270, 62], [140, 190, 46], [180, 240, 58], [232, 160, 44], [270, 220, 64]];
  export function scene(night: boolean) {
    var g = 'compare-scene' + (night ? 'n' : 'd'), out = '<svg viewBox="0 0 330 460" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1">' +
      (night ? '<stop offset="0" stop-color="#0E0B2E"/><stop offset=".6" stop-color="#2B1F5E"/><stop offset="1" stop-color="#5A3A7A"/>' : '<stop offset="0" stop-color="#8CC8FF"/><stop offset=".65" stop-color="#CFE7FF"/><stop offset="1" stop-color="#FFE2C2"/>') +
      '</linearGradient></defs><rect width="330" height="460" fill="url(#' + g + ')"/>';
    if (night) {
      for (var s = 0; s < 26; s++) out += '<circle cx="' + ((s * 73) % 330) + '" cy="' + ((s * 41) % 200 + 10) + '" r="' + (s % 3 ? 1 : 1.6) + '" fill="#fff" opacity="' + (0.4 + (s % 4) * 0.15) + '"/>';
      out += '<circle cx="250" cy="96" r="30" fill="#F2EEFF"/><circle cx="238" cy="88" r="27" fill="#1A1440"/>';
    } else {
      out += '<circle cx="250" cy="96" r="34" fill="#FFD27A"/><circle cx="250" cy="96" r="56" fill="#FFD27A" opacity=".25"/>';
      out += '<ellipse cx="80" cy="120" rx="46" ry="14" fill="#fff" opacity=".8"/><ellipse cx="110" cy="112" rx="30" ry="12" fill="#fff" opacity=".8"/>';
    }
    B.forEach(function (b, i) {
      var x = b[0], top = 460 - 120 - b[1], w = b[2];
      out += '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + (b[1] + 120) + '" fill="' + (night ? (i % 2 ? '#1E1A3E' : '#251F4A') : (i % 2 ? '#B9C6D8' : '#D3DCE8')) + '"/>';
      for (var r = top + 14; r < 330; r += 18) for (var c = x + 8; c < x + w - 8; c += 14) {
        var lit = ((r * 7 + c * 3 + i * 11) % 9) < 4;
        out += '<rect x="' + c + '" y="' + r + '" width="7" height="9" rx="1" fill="' + (night ? (lit ? '#FFD27A' : '#2E2860') : '#8FB2D9') + '"' + (night && lit ? ' opacity=".95"' : ' opacity=".7"') + '/>';
      }
    });
    out += '<rect y="330" width="330" height="130" fill="' + (night ? '#141030' : '#5E9BC9') + '"/>';
    for (var k = 0; k < 7; k++) out += '<rect x="' + (k * 50 + (night ? 10 : 0)) + '" y="' + (350 + k * 13) + '" width="' + (30 + k * 4) + '" height="2" rx="1" fill="' + (night ? '#FFD27A' : '#fff') + '" opacity="' + (night ? .5 : .55) + '"/>';
    return out + '</svg>';
  }
