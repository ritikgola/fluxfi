// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract FluxFi {

    mapping(address => uint256) public balances;

    // ✅ EVENTS
    event Deposited(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount);

    function deposit() public payable {
        require(msg.value > 0, "Send ETH");

        balances[msg.sender] += msg.value;

        emit Deposited(msg.sender, msg.value); // ✅ emit event
    }

    function withdraw(uint256 amount) public {
        require(balances[msg.sender] >= amount, "Not enough balance");

        balances[msg.sender] -= amount;
        payable(msg.sender).transfer(amount);

        emit Withdrawn(msg.sender, amount); // ✅ emit event
    }

    function getBalance() public view returns (uint256) {
        return balances[msg.sender];
    }
}