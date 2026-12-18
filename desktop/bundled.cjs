// esbuild already bundled all runtime code. Exclude the web server's node_modules.
exports.beforeBuild = () => false;
