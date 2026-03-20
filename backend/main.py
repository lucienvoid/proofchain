from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uuid

# Internal modules
from backend.crypto_utils import hash_file
from backend.blockchain_utils import add_hash_to_blockchain, verify_hash_on_blockchain

app = FastAPI(title="ProofChain API")

# CORS (frontend will break without this)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------
#        UPLOAD
# -------------------------
@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    try:
        file_data = await file.read()

        # 1. Hash
        file_hash = hash_file(file_data)

        # 2. Store on blockchain
        tx_hash = add_hash_to_blockchain(file_hash)

        # 3. Generate evidence ID
        evidence_id = str(uuid.uuid4())

        return {
            "evidence_id": evidence_id,
            "file_hash": file_hash,
            "tx_hash": tx_hash
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# -------------------------
#        VERIFY
# -------------------------
@app.post("/verify")
async def verify_file(file: UploadFile = File(...)):
    try:
        file_data = await file.read()

        # 1. Hash
        file_hash = hash_file(file_data)

        # 2. Verify on blockchain
        is_valid = verify_hash_on_blockchain(file_hash)

        return {
            "status": "VERIFIED" if is_valid else "TAMPERED",
            "file_hash": file_hash
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# -------------------------
#   HEALTH CHECK (optional)
# -------------------------
@app.get("/")
def root():
    return {"status": "ProofChain backend running"}