# ScannerWidget

ScannerWidget adds camera and image-file scanning for QR codes and barcodes to a ThingWorx mashup. It uses [html5-qrcode](https://github.com/mebjas/html5-qrcode) and exposes the decoded string as the `decodedScanValue` property.

[Download the v1.0.0 extension](https://github.com/Velotic-Field/ScannerWidget/releases/download/v1.0.0/ScannerWidget-dev-1.0.0.zip) and the [user manual with screenshots](https://github.com/Velotic-Field/ScannerWidget/releases/download/v1.0.0/ScannerWidget_V1.0.0_UserManual.docx). The extension declares ThingWorx 9.3.0 as its minimum version. The manual describes ThingWorx 9.5.0.

## Install and use

1. Import `ScannerWidget-dev-1.0.0.zip` as an extension in ThingWorx Composer.
2. Open a mashup in Mashup Builder and add `qrCodeScannerWidget` from the widget picker. Use one scanner widget per mashup with v1.0.0 because the release uses a fixed scanner element ID.
3. Bind `decodedScanValue` to a text widget or a service input. The property updates after a successful scan.
4. Open the mashup over HTTPS and grant camera permission when prompted, or choose an image file containing a code.

## Build from source

Run `npm ci` and `npm run build`. The package is written to `dist/ScannerWidget-dev-1.0.0.zip`. The build was verified with Node.js 24.

Widget author: Stefan Neagu.

<!-- VELOTIC-LEGAL-START (INTERIM) -->
### Disclaimer
This sample code is not a Velotic product, is not supported by Velotic, and has not been reviewed for security. Velotic will not accept support cases for it and has no obligation to maintain, update or fix it. It was written for specific product versions at a specific point in time and may not work with other versions. You assume all risk of using it, including security risk.

### License
MIT License

Copyright (c) 2026 InnovatePro Management USA LLC d/b/a Velotic

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
<!-- VELOTIC-LEGAL-END -->

The bundled html5-qrcode library uses [Apache 2.0](licenses/html5-qrcode.txt). The [original widget notice](licenses/original-widget.txt) is retained.
