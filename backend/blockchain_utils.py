# backend/blockchain_utils.py

import os
import json
from web3 import Web3
from dotenv import load_dotenv

# Load environment variables
load_dotenv(dotenv_path="backend/.env")

# Environment
RPC_URL = os.getenv("RPC_URL", "http://127.0.0.1:7545")
PRIVATE_KEY = os.getenv("PRIVATE_KEY")
CONTRACT_ADDRESS = os.getenv("CONTRACT_ADDRESS")

if not PRIVATE_KEY:
    raise Exception("PRIVATE_KEY is missing in .env")

if not CONTRACT_ADDRESS:
    raise Exception("CONTRACT_ADDRESS is missing in .env")

# Paths
ABI_PATH = os.path.join(os.path.dirname(__file__), "Evidence.json")

if not os.path.exists(ABI_PATH):
    raise Exception("Evidence.json ABI file missing in backend folder")

# Load ABI
with open(ABI_PATH, "r") as f:
    ABI = json.load(f)["abi"]

# Connect
w3 = Web3(Web3.HTTPProvider(RPC_URL))
if not w3.is_connected():
    raise Exception(f"Failed to connect to blockchain at {RPC_URL}")

# Contract
contract = w3.eth.contract(
    address=Web3.to_checksum_address(CONTRACT_ADDRESS),
    abi=ABI
)

# Account
account = w3.eth.account.from_key(PRIVATE_KEY)
SENDER = account.address


def _hash_to_bytes32(h: str) -> bytes:
    clean = h[2:] if h.startswith("0x") else h
    if len(clean) != 64:
        raise Exception("Hash must be 32 bytes (64 hex chars)")
    return bytes.fromhex(clean)


def add_hash_to_blockchain(hash_hex: str) -> str:
    hash_bytes = _hash_to_bytes32(hash_hex)

    nonce = w3.eth.get_transaction_count(SENDER)

    tx = contract.functions.addEvidenceHash(hash_bytes).build_transaction({
        "from": SENDER,
        "nonce": nonce,
        "gas": 300000,
        "maxFeePerGas": w3.to_wei("2", "gwei"),
        "maxPriorityFeePerGas": w3.to_wei("1", "gwei"),
        "chainId": w3.eth.chain_id,
    })

    signed = w3.eth.account.sign_transaction(tx, PRIVATE_KEY)

    raw = getattr(signed, "rawTransaction", None) or signed.raw_transaction

    tx_hash = w3.eth.send_raw_transaction(raw)

    return tx_hash.hex()


def verify_hash_on_blockchain(hash_hex: str) -> bool:
    hash_bytes = _hash_to_bytes32(hash_hex)
    return contract.functions.verifyEvidenceHash(hash_bytes).call()


def get_blockchain_info():
    return {
        "connected": w3.is_connected(),
        "chain_id": w3.eth.chain_id,
        "latest_block": w3.eth.block_number,
        "sender": SENDER,
    }
