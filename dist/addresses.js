/** Base Sepolia (chainId 84532). Verified live on-chain 2026-08-12. */
export const BASE_SEPOLIA = {
    chainId: 84532,
    /** Circle USDC, FiatTokenV2_2, 6 decimals. */
    usdc: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
    /** P2FluxX402Splitter v2 (AI agent payments, x402 exact and upto). Code checked on-chain 2026-10-02. */
    x402Splitter: '0x12Ae2c266014EB2A181024D12be9C4e5F468f7c8',
    /** P2FluxBatchVaults (prepaid agent payments, 3%). Code checked on-chain 2026-10-02. */
    batchVaults: '0x08EbEb85c53895F752bdAc9C115aF33FCff04F3E',
    /**
     * Contracts v2 (test), deployed 2026-11-24 from commit 694d830, Sourcify exact_match,
     * manifest manifests/base-sepolia-v2.json. Code checked on-chain 2026-12-01.
     */
    feeRegistry: '0xC8358FF6d45272581b8C2D5E38E0AcE1DfdA6031',
    feeRegistryDeployBlock: 63018197,
    paymentsV2: '0xEC2fFAa31fb6AE9D2FCD48119C8c5c2c4E1dF780',
    paymentsV2DeployBlock: 63018199,
    recurringV2: '0xFBc650689fEA1DbC23113841D8FD0Be4992FacA3',
    recurringV2DeployBlock: 63018202,
    send: '0x52928B8B5a641eef9912b9101E6094C8180d996f',
    sendDeployBlock: 63018204,
    explorer: 'https://sepolia.basescan.org',
};
/**
 * Base Mainnet (chainId 8453).
 *
 * The USDC address is Circle's native issue on Base, published at circle.com/usdc and mirrored by
 * Base's own docs - the one address real money lives at. Everything signed against it is real:
 * there is no faucet, no reset, and no second chance on a typo, which is why it is a named constant
 * here rather than something an environment file spells out by hand.
 */
export const BASE_MAINNET = {
    chainId: 8453,
    /** Circle USDC, native (not USDbC), 6 decimals. */
    usdc: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
    /** P2FluxSplitter, deployed 2026-08-23 (tx 0x159fabcf...19cf2), Sourcify exact_match. */
    splitter: '0x5A3bD0945cd0C80B124870881dE49a717D20E0D0',
    /** The block the splitter deployed in - the canonical floor for payment-recovery log searches. */
    splitterDeployBlock: 50362015,
    /** P2FluxRecurring, deployed 2026-08-23 (tx 0xf849fd1d...ba5ce), Sourcify exact_match. */
    recurring: '0xb415A9910Ef627e3bEF10F5Cb9DC92a3271e0975',
    /**
     * P2FluxSponsoredSplitter, deployed 2026-09-06 from manifest sha256 827b76fa…b2034
     * (tx 0xb203550c...b1f5, deployer nonce 2). One-time payments whose network fee the buyer pays in
     * USDC; the relayer sends the transaction. Immutables read back and verified against the manifest.
     */
    sponsoredSplitter: '0x95E18ec05D4282acB3aab7aD60325bA4EEeEa8df',
    /** The block the sponsored splitter deployed in - the floor for sponsored payment-recovery searches. */
    sponsoredSplitterDeployBlock: 50966621,
    /**
     * P2FluxGasSponsor, deployed 2026-09-06 from the same manifest (tx 0x7d8031bf...3bf5, deployer
     * nonce 3). Subscription signup, allowance restore and allowance removal for a customer holding no ETH.
     */
    gasSponsor: '0xD1DDAaa301403d18fD4A23Fc69493ef48af90285',
    gasSponsorDeployBlock: 50966742,
    /**
     * P2FluxX402Splitter (AI agent payments, x402 exact and upto), deployed 2026-10-01 from manifest
     * sha256 4065edac…8232 (tx 0x111774a3...b952, deployer nonce 4), Sourcify exact_match.
     */
    x402Splitter: '0x9A11CE97eaE8674a70487b1D18C06b1C7f654Ec1',
    x402SplitterDeployBlock: 52031062,
    /** P2FluxBatchVaults (prepaid agent payments, 3%), deployed 2026-10-01 from manifest b4aa7509…9c67 (nonce 5). */
    batchVaults: '0xa62eDD9B45a0564a63C248564335BA7B2E3877A4',
    /** P2FluxGasRefill (keeps the relayer in gas from the gas treasury's USDC), 2026-10-01, manifest 48bebefb…2adc (nonce 6). */
    gasRefill: '0x78cb470600EA0D68cE846bfc3bB455786BF56537',
    /**
     * Contracts v2, deployed 2026-11-27 by deployer 0x1089f4E0…8B87 (nonces 0-3), Sourcify exact_match,
     * manifest manifests/base-mainnet-v2.json. Fees live in the registry (48 h delay on every change).
     */
    feeRegistry: '0xD2cF395AD32FadA56f9915b30cF27D38f810FE06',
    feeRegistryDeployBlock: 62901320,
    paymentsV2: '0x5915dc4808D0b04588cec96C186C71777F5523b6',
    paymentsV2DeployBlock: 62901336,
    recurringV2: '0x5CA68E8dF8409DF35434B35E93fcBc81D9DE7919',
    recurringV2DeployBlock: 62901346,
    send: '0xD8705734c5eD8d736879F9BAe588Fb74d63b8235',
    sendDeployBlock: 62901354,
    explorer: 'https://basescan.org',
};
/** The chains this protocol is deployed to, by id. */
export const CHAINS = {
    [BASE_SEPOLIA.chainId]: BASE_SEPOLIA,
    [BASE_MAINNET.chainId]: BASE_MAINNET,
};
export const USDC_DECIMALS = 6;
/** 1 USDC = 1_000_000 base units. */
export const usdc = (amount) => {
    const [whole, frac = ''] = amount.split('.');
    return BigInt(whole + frac.padEnd(USDC_DECIMALS, '0').slice(0, USDC_DECIMALS));
};
export const formatUsdc = (value) => {
    const s = value.toString().padStart(USDC_DECIMALS + 1, '0');
    return `${s.slice(0, -USDC_DECIMALS)}.${s.slice(-USDC_DECIMALS)}`;
};
/**
 * An explorer link for a transaction. Chain-aware, because a Sepolia link to a Mainnet transaction
 * is a 404 that reads like a missing payment. Defaults to Sepolia for the existing dev tooling.
 */
export const txLink = (hash, chainId = BASE_SEPOLIA.chainId) => `${(CHAINS[chainId] ?? BASE_SEPOLIA).explorer}/tx/${hash}`;
