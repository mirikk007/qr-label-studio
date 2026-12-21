# Label Press · QR-этикетки

QRCode.js with corrected UTF-8 encoding for emoji and multilingual text, bulk labels, printable sheets and PNG export.

![QR-этикетки](preview.png)

## Quick start

[Download ZIP](https://github.com/mirikk007/qr-label-studio/archive/refs/heads/main.zip), extract the whole folder and open **index.html** in a modern browser. The interface is in Russian. All processing runs locally. No build, external API or CDN is required.

## Как пользоваться

Вставьте до 60 строк. В каждой укажите подпись и содержимое через знак | или просто текст. Печать сохраняет только этикетки. Через диалог печати можно получить PDF.

Одна строка полезной нагрузки ограничена 500 байтами UTF-8. Кодирование использует TextEncoder без добавления BOM.

## Implementation & tests

The extension in [app.js](app.js) uses `QRCode.labels(text)`. Run the checks in [tests.js](tests.js) by appending `?test` to the local page URL, for example `index.html?test`. The page reports PASS with the assertion count or the first failure.

## Credits

Independent derivative based on [davidshimjs/qrcodejs](https://github.com/davidshimjs/qrcodejs) at `04f46c6a0708418cb7b96fc563eacae0fbf77674`. The first commit contains the [upstream library snapshot](vendor/SOURCE.md) and [original license](vendor/LICENSE). This edition replaces the byte encoder and size estimate in qrcode.js with TextEncoder. The offline app, extension and tests are [MIT licensed](LICENSE).
