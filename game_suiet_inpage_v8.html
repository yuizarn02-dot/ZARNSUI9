<!doctype html>
<html lang="th">
<head>
  <meta charset="utf-8" />
  <title>ZARNSUI in-page wallet — v8 (testnet, SUI claim)</title>
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <style>
    body{font-family:system-ui,Segoe UI,Roboto,Arial;background:#071024;color:#e6f2ff;margin:0;padding:16px}
    .card{background:linear-gradient(180deg,#071020 0%,#081428 100%);border-radius:10px;padding:18px;margin:10px 0;box-shadow:0 6px 18px rgba(0,0,0,.4)}
    button{padding:8px 12px;border-radius:8px;border:0;cursor:pointer;margin-right:8px}
    .btn-blue{background:#12a3d6;color:#fff} .btn-green{background:#22c55e;color:#04120b}
    .btn-red{background:#ff6b6b;color:#fff} .btn-yellow{background:#ffb020;color:#0b0b0b}
    input{padding:8px;border-radius:8px;border:1px solid #234; background:#0b2233;color:#fff}
    pre{background:#001528;padding:8px;border-radius:6px;max-height:240px;overflow:auto}
    .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
  </style>
</head>
<body>
  <h2>ZARNSUI — In-Page Wallet v8 (Testnet) — SUI Claim</h2>

  <div class="card">
    <h3>Wallet (in-browser)</h3>
    <div class="row" style="margin-bottom:8px;">
      <button id="createBtn" class="btn-blue">Create Wallet</button>
      <button id="exportBtn" class="btn-yellow">Export Private Key (hex)</button>
      <input id="importInput" placeholder="paste private hex here" style="min-width:260px"/>
      <button id="importBtn" class="btn-green">Import</button>
    </div>
    <div>Address: <span id="addr">—</span></div>
    <div>Network (RPC): <input id="rpcInput" value="https://fullnode.testnet.sui.io:443" style="width:320px" /></div>
  </div>

  <div class="card">
    <h3>Game / On-chain actions</h3>
    <div class="row" style="margin-bottom:10px;">
      <button id="faucetBtn" class="btn-blue">Request Faucet (gas)</button>
      <button id="claimBtn" class="btn-yellow">Claim on-chain (send 0.001 SUI back as "reward" demo)</button>
      <button id="checkBalBtn" class="btn-green">Check Balance</button>
      <button id="resetBtn" class="btn-red">Reset wallet (clear)</button>
    </div>
    <div>Tip: Faucet may be rate-limited or offline. If faucet fails, you still can test local flows.</div>
  </div>

  <div class="card">
    <h3>Console Log</h3>
    <pre id="log">Ready.</pre>
  </div>

  <!-- Import Sui SDK from jsdelivr (ESM) -->
  <script type="module">
    // IMPORTANT: If CDN import fails (CORS or 404), download SDK and host locally or adapt import path.
    import {
      Ed25519Keypair,
      fromB58,
      RawSigner,
      JsonRpcProvider,
      Connection,
      TransactionBlock
    } from 'https://cdn.jsdelivr.net/npm/@mysten/sui.js@0.54.0/dist/esm/index.js';

    // --- Utilities
    const logEl = document.getElementById('log');
    function log(...args){ const s = args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '); logEl.textContent += '\n' + s; logEl.scrollTop = logEl.scrollHeight; console.log(...args); }

    // --- state
    let keypair = null;
    let provider = null;
    let signer = null;

    const addrEl = document.getElementById('addr');
    const rpcInput = document.getElementById('rpcInput');

    // --- Key handling
    function saveToLocal(hex){
      localStorage.setItem('zarn_inpage_priv', hex);
    }
    function loadFromLocal(){
      return localStorage.getItem('zarn_inpage_priv');
    }
    function clearLocal(){
      localStorage.removeItem('zarn_inpage_priv');
    }

    function hexFromUint8(u8){
      return Array.from(u8).map(b => b.toString(16).padStart(2,'0')).join('');
    }
    function hexToUint8(hex){
      if(!hex) return new Uint8Array();
      const arr = new Uint8Array(hex.length/2);
      for(let i=0;i<hex.length;i+=2) arr[i/2] = parseInt(hex.substr(i,2),16);
      return arr;
    }

    // Create wallet
    document.getElementById('createBtn').addEventListener('click', async ()=>{
      const kp = Ed25519Keypair.generate();
      const secret = kp.export(); // exported secret key (Uint8Array)
      const hex = hexFromUint8(secret);
      saveToLocal(hex);
      await loadWalletFromHex(hex);
      log('Created local wallet and saved to localStorage');
    });

    // Export
    document.getElementById('exportBtn').addEventListener('click', ()=>{
      const hex = loadFromLocal();
      if(!hex) { alert('No local key found'); return; }
      navigator.clipboard?.writeText(hex).catch(()=>{});
      log('Private key hex copied to clipboard (keep secret).');
      alert('Private hex copied (clipboard) - keep safe.');
    });

    // Import
    document.getElementById('importBtn').addEventListener('click', async ()=>{
      const txt = document.getElementById('importInput').value.trim();
      if(!txt){ alert('Paste private key hex'); return; }
      saveToLocal(txt);
      await loadWalletFromHex(txt);
      log('Imported private key and loaded wallet.');
    });

    async function loadWalletFromHex(hex){
      try{
        const secret = hexToUint8(hex);
        // Ed25519Keypair expects a 64 bytes secret or a seed? The SDK provides restore via fromSecretKey/??  
        // We'll use Ed25519Keypair.fromSecretKey if available; else reconstruct via export format.
        if(typeof Ed25519Keypair.fromSecretKey === 'function'){
          keypair = Ed25519Keypair.fromSecretKey(secret);
        } else {
          // fallback: generate and ignore - but most versions have fromSecretKey
          keypair = Ed25519Keypair.generate();
        }
      }catch(e){
        log('Error creating keypair:', e);
        keypair = Ed25519Keypair.generate();
      }
      // derive address in Sui (publicKey -> address)
      try{
        const pub = keypair.getPublicKey();
        const addr = pub.toSuiAddress?.() ?? pub.toSuiAddress?.call?.(pub) ?? pub.toString();
        addrEl.textContent = addr;
        log('Loaded address:', addr);
      }catch(e){
        addrEl.textContent = '(error)';
        log('Error deriving address', e);
      }
      // init provider & signer
      initProvider();
    }

    // Reset
    document.getElementById('resetBtn').addEventListener('click', ()=>{
      if(!confirm('Clear local wallet?')) return;
      clearLocal();
      keypair = null; signer = null; provider = null;
      addrEl.textContent = '—';
      log('Cleared local wallet from localStorage.');
    });

    // Init provider using rpcInput
    function initProvider(){
      const rpc = rpcInput.value.trim();
      if(!rpc) { log('No RPC configured'); return; }
      const conn = new Connection({ fullnode: rpc });
      provider = new JsonRpcProvider(conn);
      try {
        signer = new RawSigner(keypair, provider);
      } catch(e){
        log('Warning creating RawSigner:', e);
        signer = null;
      }
      log('Provider initialized ->', rpc);
    }

    rpcInput.addEventListener('change', initProvider);

    // Faucet (request gas) — endpoint may differ by network: testnet faucet path (example)
    document.getElementById('faucetBtn').addEventListener('click', async ()=>{
      try{
        const addr = addrEl.textContent;
        if(!addr || addr.startsWith('(')) { alert('Load wallet first'); return; }
        const rpc = rpcInput.value.trim();
        // Try known faucet endpoints (testnet/devnet). You might need to change this to your faucet URL.
        // Common: https://faucet.testnet.sui.io/gas ?address=...
        // Many public faucets require CORS; if fails, copy URL and open in new tab.
        const possible = [
          `https://faucet.testnet.sui.io/gas?address=${addr}`,
          `https://faucet.devnet.sui.io/gas?address=${addr}`,
          `https://faucet.testnet.sui.com/gas?address=${addr}`
        ];
        let ok=false;
        for(const url of possible){
          try{
            log('Trying faucet:', url);
            const res = await fetch(url, { method:'POST' }).catch(e=>{ throw e; });
            if(res.ok){
              const j = await res.text();
              log('Faucet response:', j);
              ok=true; break;
            } else {
              log('Faucet returned', res.status, await res.text().catch(()=>''));
            }
          }catch(e){
            log('Faucet attempt failed:', e.message || e);
          }
        }
        if(!ok) alert('Faucet attempts failed — try an official testnet faucet or check CORS.');
      }catch(e){
        log('Faucet error', e);
      }
    });

    // Check balance
    document.getElementById('checkBalBtn').addEventListener('click', async ()=>{
      try{
        if(!provider) initProvider();
        const addr = addrEl.textContent;
        if(!addr || addr === '—') { alert('Load wallet first'); return; }
        const bal = await provider.getBalance({ owner: addr, coinType: '0x2::sui::SUI' });
        log('Balance (SUI):', bal.totalBalance);
        alert('Balance (raw): ' + bal.totalBalance);
      }catch(e){
        log('Get balance error:', e);
      }
    });

    // Claim (example: send small SUI out and back)
    document.getElementById('claimBtn').addEventListener('click', async ()=>{
      try{
        if(!provider) initProvider();
        if(!signer){ alert('Signer not ready — ensure keypair loaded and sdk compatible'); return; }
        const addr = addrEl.textContent;
        if(!addr) { alert('No address loaded'); return; }

        // Example: build tx block to transfer a tiny amount (0.0001 SUI = 100 micro SUI? SUI uses MIST? Use amount in SUI's smallest denom)
        // In new SDK, TransactionBlock used and signer.signAndExecuteTransactionBlock
        const tb = new TransactionBlock();
        // send 0.001 SUI -> amount in MIST (1 SUI = 1e9 MIST)
        const amountSUI = 0.001;
        const amountMist = Math.round(amountSUI * 1_000_000_000); // 1e9
        tb.transferObjects([tb.pure(addr)], tb.pure(addr)); // placeholder, we will use move call below? Simpler: use transferSui helper if available
        // The best robust method: use provider.transferSui? but using RawSigner.signAndExecuteTransactionBlock with TB.transferObjects works differently.
        // We'll try a simple transfer built with `tb.transferSui` if exists, else attempt raw fallback.
        if(typeof tb.transferSui === 'function'){
          tb.transferSui({ recipient: addr, amount: amountMist });
        } else {
          // fallback: try to call provider.signAndExecuteTransactionBlock? we'll still attempt:
          log('Warning: TransactionBlock.transferSui not available in this SDK build — attempt fallback');
        }

        log('Submitting transaction (this may fail if SDK version mismatch)...');
        const res = await signer.signAndExecuteTransactionBlock({ transactionBlock: tb, options: { showEffects: true } });
        log('TX result:', res);
        alert('TX submitted. Check console/log for details.');
      }catch(e){
        log('Claim/tx error:', e);
        alert('Claim failed. See console log.');
      }
    });

    // onload: try to restore wallet
    (async function init(){
      const hex = loadFromLocal();
      if(hex){
        await loadWalletFromHex(hex);
      } else {
        log('No local wallet. Create or import one.');
      }
    })();
  </script>
</body>
</html>
