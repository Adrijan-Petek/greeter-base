const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Greeter", function () {
  it("Should deploy with an initial message", async function () {
    const Greeter = await ethers.getContractFactory("Greeter");
    const greeter = await Greeter.deploy("Hello Base!");
    await greeter.waitForDeployment();

    expect(await greeter.message()).to.equal("Hello Base!");
  });

  it("Should allow users to update message", async function () {
    const [user] = await ethers.getSigners();
    const Greeter = await ethers.getContractFactory("Greeter");
    const greeter = await Greeter.deploy("First Message");
    await greeter.waitForDeployment();

    await greeter.connect(user).setMessage("New Message!");
    expect(await greeter.message()).to.equal("New Message!");
  });

  it("Should allow owner to reset message", async function () {
    const [owner] = await ethers.getSigners();
    const Greeter = await ethers.getContractFactory("Greeter");
    const greeter = await Greeter.deploy("Reset me");
    await greeter.waitForDeployment();

    await greeter.connect(owner).resetMessage();
    expect(await greeter.message()).to.equal("");
  });
});
