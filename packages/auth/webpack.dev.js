const common = require("./webpack.common");

module.exports = {
  ...common,
  mode: "development",
  devServer: {
    port: 3002,
    historyApiFallback: true,
  },
};