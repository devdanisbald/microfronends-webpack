const common = require("./webpack.common");

module.exports = {
  ...common,
  mode: "production",
  output: {
    publicPath: "auto",
    clean: true,
  },
};