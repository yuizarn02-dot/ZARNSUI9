// ✅ ZARNSUI SDK Minimal for Testnet (with Wallet + Objects API)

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
      console.error("❌ Failed to fetch SUI network", e);
      return "error";
    }
  }

  async getOwnedObjects(owner) {
    try {
      const res = await fetch(this.url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "suix_getOwnedObjects",
          params: [owner, { options: { showType: true, showDisplay: true } }],
        }),
      });
      const data = await res.json();
      return data.result?.data || [];
    } catch (e) {
      console.error("❌ Error getOwnedObjects", e);
      return [];
    }
  }
}

// ✅ Check wallet injected from Suiet
if (typeof window.sui !== "undefined") {
  console.log("✅ Suiet wallet detected:", window.sui);
} else {
  console.warn("❌ Suiet wallet not found. Please open this site with Suiet extension enabled.");
}
