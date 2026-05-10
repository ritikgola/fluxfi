const hre = require("hardhat");

async function main() {
  const FluxFi = await hre.ethers.getContractFactory("FluxFi");
  const contract = await FluxFi.deploy();

  await contract.waitForDeployment();

  console.log("CONTRACT_ADDRESS:", await contract.getAddress());
}

main();