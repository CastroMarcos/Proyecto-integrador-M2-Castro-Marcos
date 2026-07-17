module.exports = {
    entry: {
       app: "./scripts/index.js",
       form: "./scripts/formulario.js",
    },
    output: {
        path: __dirname + "/public",
        filename: "bundle.js",
    },
};