QRCode.labels = function (text) {
  const lines = text.split(/\r?\n/).filter((s) => s.trim());
  if (!lines.length || lines.length > 60) throw Error('Введите от 1 до 60 строк');
  return lines.map((s, i) => {
    const sep = s.indexOf('|'),
      value = s.slice(sep + 1).trim(),
      name = sep < 0 ? value : s.slice(0, sep).trim();
    if (!value || new TextEncoder().encode(value).length > 500)
      throw Error('Строка ' + (i + 1) + ' — требуется от 1 до 500 байт UTF-8');
    return { name: name || 'QR ' + (i + 1), value };
  });
};
function raster(value) {
  const temp = document.createElement('div');
  const code = new QRCode(temp, { width: 192, height: 192, correctLevel: QRCode.CorrectLevel.M });
  code.makeCode(value);
  const model = code._oQRCode,
    n = model.getModuleCount(),
    cell = Math.ceil(720 / (n + 8));
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = (n + 8) * cell;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#101010';
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++)
      if (model.isDark(r, c)) ctx.fillRect((c + 4) * cell, (r + 4) * cell, cell, cell);
  return canvas;
}
function generate() {
  $('sheet').replaceChildren();
  $('print').disabled = true;
  message('');
  try {
    const fragment = document.createDocumentFragment();
    QRCode.labels($('input').value).forEach(({ name, value }, i) => {
      const card = document.createElement('article'),
        canvas = raster(value),
        title = document.createElement('b'),
        b = document.createElement('button');
      title.textContent = name;
      b.className = 'light';
      b.textContent = 'Скачать PNG ↓';
      b.onclick = () => canvas.toBlob((blob) => download(blob, 'label-' + (i + 1) + '.png'));
      card.append(canvas, title, b);
      fragment.append(card);
    });
    $('sheet').append(fragment);
    $('print').disabled = false;
  } catch (e) {
    message(e.message || String(e));
  }
}
$('input').oninput = () => {
  $('print').disabled = true;
  $('sheet').replaceChildren();
  message('Нажмите «Создать» для обновления кодов.');
};
$('make').onclick = generate;
$('print').onclick = () => window.print();
generate();
