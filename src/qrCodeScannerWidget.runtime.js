import { Html5QrcodeScanner } from "./html5-qrcode.min.js";

TW.Runtime.Widgets.qrCodeScannerWidget = function () {
    let scanner;

    this.renderHtml = function () {
        return '<div class="widget-content widget-qrCodeScannerWidget">' +
            '<div class="qrCodeScannerWidget-reader" style="width: 500px"></div>' +
            '</div>';
    };

    this.afterRender = function () {
        const readerId = this.jqElementId + '-qr-reader';
        this.jqElement.find('.qrCodeScannerWidget-reader').attr('id', readerId);

        const activeScanner = new Html5QrcodeScanner(
            readerId,
            { fps: 10, qrbox: { width: 250, height: 250 } },
            false
        );
        scanner = activeScanner;
        activeScanner.render(decodedText => {
            if (scanner === activeScanner) {
                this.setProperty('decodedScanValue', decodedText);
            }
        }, () => {});
    };

    this.updateProperty = function (updatePropertyInfo) {
        if (updatePropertyInfo.TargetProperty === 'decodedScanValue') {
            this.setProperty('decodedScanValue', updatePropertyInfo.SinglePropertyValue);
        }
    };

    this.beforeDestroy = function () {
        const activeScanner = scanner;
        scanner = undefined;
        if (activeScanner) {
            activeScanner.clear().catch(() => {
                console.warn('ScannerWidget could not clear the scanner.');
            });
        }
    };
};
