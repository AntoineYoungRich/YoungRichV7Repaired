
const contractAddress = "0xb814fF90AcAB8bFA34B7292f27C2f776DA1D17fC";
const abi = [
  "function getBalance(address user) view returns (uint256)",
  "function getReserve() view returns (uint256)",
  "function withdraw()"
];

let provider, signer, contract;

async function connectWallet() {
  const debugConsole = document.getElementById("debugConsole");
  try {
    if (!window.ethereum) throw new Error("MetaMask not found.");
    provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    signer = provider.getSigner();
    const userAddress = await signer.getAddress();
    document.getElementById("walletAddress").textContent = userAddress;
    debugConsole.textContent += `\nWallet connected: ${userAddress}`;
    contract = new ethers.Contract(contractAddress, abi, signer);
    updateValues();
  } catch (err) {
    debugConsole.textContent += `\nError: ${err.message}`;
  }
}

async function updateValues() {
  const debugConsole = document.getElementById("debugConsole");
  try {
    const userAddress = await signer.getAddress();
    const balance = await contract.getBalance(userAddress);
    const reserve = await contract.getReserve();
    document.getElementById("balance").textContent = ethers.utils.formatEther(balance) + " MATIC";
    document.getElementById("reserve").textContent = ethers.utils.formatEther(reserve) + " MATIC";
  } catch (err) {
    debugConsole.textContent += `\nError updating values: ${err.message}`;
  }
}

async function withdraw() {
  const debugConsole = document.getElementById("debugConsole");
  try {
    const tx = await contract.withdraw();
    debugConsole.textContent += "\nTransaction sent. Waiting for confirmation...";
    await tx.wait();
    debugConsole.textContent += "\nWithdraw successful!";
    updateValues();
  } catch (err) {
    debugConsole.textContent += `\nWithdraw error: ${err.message}`;
  }
}
