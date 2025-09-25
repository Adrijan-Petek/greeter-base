const hre = require("hardhat");

async function main() {
  const Greeter = await hre.ethers.getContractFactory("Greeter");
  const greeter = await Greeter.deploy("Hello from Base!");
  await greeter.waitForDeployment();
  console.log("Greeter deployed to:", greeter.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
