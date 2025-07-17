window.addEventListener('load', () => {
  if (window.ethereum) {
    window.ethereum.request({ method: 'eth_requestAccounts' });
    // Intercept transaction requests here
  }
  if (window.sui) {
    // Watch for Sui wallet connection and transaction intent
  }
});