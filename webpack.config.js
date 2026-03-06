const path = require("path");

module.exports = {
  mode: "production",

  entry: {
    popup: "./popup.js",
    options: "./options.js",
    newtab: "./newtab.js"
  },

  output: {
    filename: "[name].bundle.js",
    path: path.resolve(__dirname, "dist")
  }
};