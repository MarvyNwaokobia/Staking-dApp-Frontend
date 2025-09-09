export const STAKING_CONTRACT_ADDRESS = "0x937b56dd3a5f94b5a1c64c5f570c9aa509810d2f";
export const TOKEN_CONTRACT_ADDRESS = "0x3baec7006ba6922c6b885d774b76557a66627b26";

export const STAKING_ABI = [
  "function stake(uint256 _amount) external",
  "function withdraw(uint256 _amount) external", 
  "function claimRewards() external",
  "function emergencyWithdraw() external",
  "function getUserDetails(address _user) external view returns (tuple(uint256 stakedAmount, uint256 lastStakeTimestamp, uint256 pendingRewards, uint256 timeUntilUnlock, bool canWithdraw))",
  "function totalStaked() external view returns (uint256)",
  "function currentRewardRate() external view returns (uint256)",
];

export const ERC20_ABI = [
  "function balanceOf(address account) external view returns (uint256)",
  "function allowance(address owner, address spender) external view returns (uint256)",
  "function approve(address spender, uint256 amount) external returns (bool)",
  "function symbol() external view returns (string)",
  "function decimals() external view returns (uint8)"
];