import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
const alice = await provider.getSigner(0);

const bob = ethers.Wallet.createRandom();
const bobAddr = bob.address;

console.log("Adresse Alice :", alice.address);
console.log("Adresse Bob :", bobAddr);

// 1. Desactiver le minage automatique
await provider.send("evm_setAutomine", [false]);
console.log("\nMinage automatique desactive.");

// Recuperer le prochain nonce d'Alice
const nonce = await provider.getTransactionCount(alice.address, "pending");

// 2. Envoyer deux transactions en attente
const tx1 = await alice.sendTransaction({
    to: bobAddr,
    value: 1n,
    nonce: nonce
});

const tx2 = await alice.sendTransaction({
    to: bobAddr,
    value: 1n,
    nonce: nonce + 1
});

console.log("\nTransaction 1 envoyee :", tx1.hash);
console.log("Transaction 2 envoyee :", tx2.hash);
console.log("Les deux transactions sont en attente.");

// 3. Miner un bloc manuellement
await provider.send("evm_mine", []);

const b = await provider.send("eth_getBlockByNumber", ["latest", false]);

console.log("\n=== RESULTAT DU MINAGE ===");
console.log("Numero du bloc :", b.number);
console.log("Nombre de transactions :", b.transactions.length);

// Reactiver le minage automatique
await provider.send("evm_setAutomine", [true]);
console.log("Minage automatique reactive.");
