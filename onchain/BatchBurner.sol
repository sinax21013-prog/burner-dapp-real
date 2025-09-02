 // SPDX-License-Identifier: MIT
 pragma solidity ^0.8.24;
 interface IERC20 {
   function transfer(address to, uint256 amount) external returns (bool);
   function transferFrom(address from, address to, uint256 amount) external returns (bool);
   function allowance(address owner, address spender) external view returns (uint256);
 }
 contract BatchBurner {
   address public immutable burnAddress;
   event Burned(address indexed user, address indexed token, uint256 amount);
   constructor(address _burnAddress){ burnAddress = _burnAddress; }
   function burn(address[] calldata tokens, uint256[] calldata amounts) external {
     require(tokens.length == amounts.length, "length mismatch");
     for(uint256 i; i<tokens.length; i++){
       if(amounts[i] == 0) continue;
       IERC20(tokens[i]).transferFrom(msg.sender, burnAddress, amounts[i]);
       emit Burned(msg.sender, tokens[i], amounts[i]);
     }
   }
 }
