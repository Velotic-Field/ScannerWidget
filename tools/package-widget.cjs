const fs = require('node:fs');
const path = require('node:path');
const { pipeline } = require('node:stream/promises');
const babel = require('@babel/core');
const { ZipFile } = require('yazl');
const { version } = require('../package.json');

const root = path.resolve(__dirname, '..');

function addWidgetFiles(archive, directory, archivePath) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const source = path.join(directory, entry.name);
        const destination = path.posix.join(archivePath, entry.name);

        if (entry.isDirectory()) {
            addWidgetFiles(archive, source, destination);
        } else if (entry.name.endsWith('.js')) {
            const output = babel.transformFileSync(source, {
                babelrc: false,
                configFile: false,
                plugins: ['remove-import-export'],
            });
            archive.addBuffer(Buffer.from(output.code), destination);
        } else {
            archive.addFile(source, destination);
        }
    }
}

async function build() {
    const metadata = fs.readFileSync(path.join(root, 'metadata.xml'));
    if (!metadata.includes('packageVersion="' + version + '"')) {
        throw new Error('The widget metadata and package.json versions must match.');
    }

    const output = path.join(root, 'dist', 'ScannerWidget-dev-' + version + '.zip');
    const archive = new ZipFile();
    archive.addBuffer(metadata, 'metadata.xml');
    addWidgetFiles(archive, path.join(root, 'src'), 'ui/qrCodeScannerWidget');

    fs.mkdirSync(path.dirname(output), { recursive: true });
    const writing = pipeline(archive.outputStream, fs.createWriteStream(output + '.tmp'));
    archive.end();
    try {
        await writing;
        fs.renameSync(output + '.tmp', output);
    } finally {
        fs.rmSync(output + '.tmp', { force: true });
    }
    console.log(output);
}

build().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
