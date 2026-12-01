# Changelog

## 0.6.0 - unreleased

- `src/addresses.ts`: contracts v2 on Base Sepolia (`feeRegistry`, `paymentsV2`, `recurringV2`, `send` and
  their deploy blocks), from `manifests/base-sepolia-v2.json`. Base Mainnet v2 has been there since 0.5.0.
- `abi/`: the v2 ABIs `P2FluxFeeRegistry.json`, `P2FluxPaymentsV2.json`, `P2FluxRecurringV2.json` and
  `P2FluxSend.json` (also `@p2flux/contracts/artifacts/<name>.json`). Built by `npm run compile` and
  `npm run abi:sync` from `contracts/v2/`, the source deployed on both networks.

Earlier versions: see the tags `v0.1.0` to `v0.5.0`.
