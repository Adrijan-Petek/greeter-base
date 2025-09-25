// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title Greeter - A simple message board contract
/// @notice Anyone can set a public greeting message
contract Greeter {
    address public owner;
    string public message;

    event MessageUpdated(address indexed from, string newMessage);

    constructor(string memory initialMessage) {
        owner = msg.sender;
        message = initialMessage;
    }

    /// @notice Update the greeting message
    /// @param newMessage The new message text
    function setMessage(string memory newMessage) external {
        message = newMessage;
        emit MessageUpdated(msg.sender, newMessage);
    }

    /// @notice Reset message to empty (only owner can do this)
    function resetMessage() external {
        require(msg.sender == owner, "Only owner can reset");
        message = "";
        emit MessageUpdated(msg.sender, "");
    }
}
