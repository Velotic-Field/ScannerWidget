
    TW.IDE.Widgets.qrCodeScannerWidget = function () {

        this.widgetIconUrl = function() {
            return  "../Common/extensions/qrCodeScannerWidget/ui/qrCodeScannerWidget/images/default_widget_icon.ide.png";
        };
    
        this.widgetProperties = function () {
            return {
                'name': 'qrCodeScannerWidget',
                'description': '',
                'category': ['Common'],
                'properties': {
                    'decodedScanValue': {
                        'baseType': 'STRING',
                        'defaultValue': 'Scanned value default',
                        'isEditable': true,
                        'isBindingSource': true,
                        'isBindingTarget': true,
                    }
                }
            }
        };
    
        this.afterSetProperty = function (name, value) {
            var thisWidget = this;
            var refreshHtml = false;
            switch (name) {
                case 'Style':
                case 'decodedScanValue':
                    thisWidget.jqElement.find('.qrCodeScannerWidget-property').text(value);
                case 'Alignment':
                    refreshHtml = true;
                    break;
                default:
                    break;
            }
            return refreshHtml;
        };
    
        this.renderHtml = function () {
            // return any HTML you want rendered for your widget
            // If you want it to change depending on properties that the user
            // has set, you can use this.getProperty(propertyName).
            return 	'<div class="widget-content widget-qrCodeScannerWidget">' +
                        '<span class="qrCodeScannerWidget-property"></span>' +
                    '</div>';
        };
    
        this.afterRender = function () {
            // NOTE: this.jqElement is the jquery reference to your html dom element
            // 		 that was returned in renderHtml()
    
            // get a reference to the value element
            var valueElem = this.jqElement.find('.qrCodeScannerWidget-property');
            // update that DOM element based on the property value that the user set
            // in the mashup builder
            valueElem.text(this.getProperty('decodedScanValue'));
        };
    
    };
    