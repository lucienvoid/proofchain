require("@nomiclabs/hardhat-ethers");

module.exports = {
  solidity: "0.8.20",
  networks: {
    ganache: {
      url: "http://127.0.0.1:7545",
      accounts: ["0x84e3824deb31420d2b8b7983ad79368846216f18ec9bffaecafb6563f99e5859"]
    }
  }
};