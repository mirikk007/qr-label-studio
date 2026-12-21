equal(QRCode.labels('A | X|Y\nПривет'), [
  { name: 'A', value: 'X|Y' },
  { name: 'Привет', value: 'Привет' },
]);
fails(() => QRCode.labels('a | '));
fails(() => QRCode.labels('📷'.repeat(126)));
fails(() => QRCode.labels('a\n'.repeat(61)));
equal(raster('A📷').width >= 720, true);
