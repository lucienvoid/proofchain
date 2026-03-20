"""
Cryptographic utilities for the HexaShield Evidence Management System.
This module provides functions for file encryption and hashing.
"""

import hashlib
from cryptography.fernet import Fernet


def generate_key() -> bytes:
    """Generate a new Fernet encryption key."""
    return Fernet.generate_key()


def encrypt_file(file_data: bytes, key: bytes) -> bytes:
    """Encrypt file data with Fernet symmetric encryption."""
    try:
        fernet = Fernet(key)
        return fernet.encrypt(file_data)
    except Exception as e:
        raise Exception(f"Encryption failed: {e}")


def decrypt_file(encrypted_data: bytes, key: bytes) -> bytes:
    """Decrypt Fernet-encrypted file data."""
    try:
        fernet = Fernet(key)
        return fernet.decrypt(encrypted_data)
    except Exception as e:
        raise Exception(f"Decryption failed: {e}")


def hash_file(file_data: bytes) -> str:
    """Return SHA-256 hash hex of file bytes."""
    return hashlib.sha256(file_data).hexdigest()


def hash_to_bytes32(hash_hex: str) -> bytes:
    """
    Convert SHA-256 hex string to strict bytes32 format.
    Ensures:
    - optional 0x is removed
    - hash is exactly 64 hex chars (32 bytes)
    """
    clean = hash_hex[2:] if hash_hex.startswith("0x") else hash_hex

    if len(clean) != 64:
        raise ValueError(f"Hash must be 64 hex characters, got {len(clean)}.")

    return bytes.fromhex(clean)
