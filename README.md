# ScannerWidget

ScannerWidget adds QR code and barcode scanning to a ThingWorx mashup. It uses [html5-qrcode](https://github.com/mebjas/html5-qrcode) to read codes from a camera or an image file and makes the decoded text available to other widgets and services.

[v1.0.0 release](https://github.com/Velotic-Field/ScannerWidget/releases/tag/v1.0.0) ? [Extension ZIP](https://github.com/Velotic-Field/ScannerWidget/releases/download/v1.0.0/ScannerWidget-dev-1.0.0.zip) ? [User manual](https://github.com/Velotic-Field/ScannerWidget/releases/download/v1.0.0/ScannerWidget_V1.0.0_UserManual.docx)

## Requirements

- The extension declares ThingWorx 9.3.0 as its minimum version. The user manual shows the setup in ThingWorx 9.5.0.
- Camera scanning requires a camera, an HTTPS mashup URL, and permission to use the camera in the browser. Image-file scanning works without camera permission.
- Use one scanner widget per mashup with v1.0.0. That release uses the same scanner element ID for every instance.

## Install and try a scan

1. Download `ScannerWidget-dev-1.0.0.zip` and import the ZIP as an extension in ThingWorx Composer.
2. Open a mashup in Mashup Builder. Add `qrCodeScannerWidget` and a **Text Field** widget.
3. In the **Bindings** panel, connect the scanner?s `decodedScanValue` property to the Text Field?s `Text` property.
4. Save the mashup and select **View Mashup**. Choose **Scan an Image File** and select an image of a QR code or barcode. The decoded text should appear in the Text Field.
5. To use a camera, select **Scan using camera directly**, grant permission when prompted, and hold the code within the scan area.

## Use the decoded value

`decodedScanValue` is a ThingWorx `STRING` property. A successful scan sets it to the text carried by the code. For example, a barcode containing `ABC-1234` updates the bound Text Field to `ABC-1234`.

To use the value in a lookup or another service, bind `decodedScanValue` to a string input on that service. Configure a separate event, such as a button click, to invoke the service once the scan result is visible.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| The camera does not start | Open the mashup over HTTPS, check the browser?s camera permissions for the ThingWorx site, and make sure another app is not using the camera. Try an image file to check the rest of the setup. |
| An image does not scan | Try a sharp, well-lit image with the entire code visible, including the margin around it. |
| A scan succeeds but the result is blank | In Mashup Builder, verify that the binding runs from the scanner?s `decodedScanValue` to the target?s `Text` property or string service input. Save and reopen the mashup after changing the binding. |

## Build from source

From the repository root, run the following commands. The build was verified with Node.js 24.

```sh
npm ci
npm run build
```

The build writes `dist/ScannerWidget-dev-1.0.0.zip`. Import that ZIP as an extension to try a locally built copy.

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
