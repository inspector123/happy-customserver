const { withAndroidManifest } = require('@expo/config-plugins');

/**
 * Allow cleartext (HTTP) traffic so a custom server URL like http://192.168.x.y:port
 * configured via the Server Configuration screen actually works.
 */
const withCleartextTraffic = (config) => {
    return withAndroidManifest(config, (manifestConfig) => {
        const application = manifestConfig.modResults.manifest.application?.[0];
        if (application) {
            application.$['android:usesCleartextTraffic'] = 'true';
        }
        return manifestConfig;
    });
};

module.exports = withCleartextTraffic;
