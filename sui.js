// Minimal SUI SDK for ZARNSUI Testnet
export class JsonRpcProvider {
  constructor(config = { url: "https://fullnode.testnet.sui.io:443" }) {
    this.url = config.url;
  }

  async getNetwork() {
    try {
      const res = await fetch(this.url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "suix_getChainIdentifier",
          params: [],
        }),
      });
      const data = await res.json();
      return data.result || "unknown";
    } catch (e) {
      console.error("Failed to fetch SUI network", e);
      return "error";
    }
  }
}

// Example: window.sui injected from Suiet wallet
if (typeof window.sui !== "undefined") {
  console.log("✅ Suiet wallet detected:", window.sui);
} else {
  console.warn("❌ Suiet wallet not found. Please install Suiet or open from desktop browser.");
}
