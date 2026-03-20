BTEMS – Blockchain Testimony & Evidence Management System

BTEMS is a secure digital evidence management platform built using FastAPI, Streamlit, and an Ethereum-based blockchain.
The system provides a tamper-proof chain of custody for digital evidence by hashing, encrypting, and storing proof of the evidence on the blockchain.

Overview

Features:

User authentication using JWT

Role-based access control (Admin, Officer, Viewer)

Evidence upload with hashing and encryption

Local encrypted file storage

Blockchain storage of SHA-256 hashes

Evidence verification through re-hashing and blockchain lookup

Streamlit-based user interface

Project Structure

backend/
main.py
auth.py
database.py
crypto_utils.py
blockchain_utils.py
init_users.py
Evidence.json
.env

frontend/
app.py

blockchain/
Evidence.sol
deploy.ts
hardhat.config.ts
package.json

Requirements

Install the required software:

Python 3.11+

Node.js and npm

Ganache GUI (local Ethereum blockchain)

FastAPI, Uvicorn, Streamlit

Web3.py and cryptography library

Python dependencies:

pip install -r requirements.txt


Blockchain dependencies:

cd blockchain
npm install

Step 1 – Start Ganache Blockchain

Open Ganache GUI and make sure the RPC server is running on:

http://127.0.0.1:7545

Step 2 – Deploy Smart Contract

Inside the blockchain folder:

npx hardhat compile
npx hardhat run scripts/deploy.ts --network ganache


Copy the deployed contract address and update backend/.env:

CONTRACT_ADDRESS=<deployed-address>
RPC_URL=http://127.0.0.1:7545

Step 3 – Initialize Database

Delete old users.db files if they exist, then run:

python -m backend.init_users


Default admin login:

username: admin
password: admin123
role: admin

Step 4 – Start FastAPI Backend

From the project root:

uvicorn backend.main:app --reload


Backend runs at:

http://127.0.0.1:8000

Step 5 – Start Streamlit Frontend

From the project root:

streamlit run app.py


Frontend opens automatically in the browser.

User Roles

Admin

Create users

Delete users

Full system access

Officer

Upload evidence

Store encrypted files

Commit hashes to blockchain

Viewer

Verify evidence files

Evidence Upload Process

User uploads file

System generates SHA-256 hash

File is encrypted and stored locally

Hash is submitted to blockchain

Blockchain stores hash immutably

Evidence Verification Process

User uploads file

System re-hashes the file

Hash checked on blockchain

Local encrypted copy is also matched

Verification result returned

Purpose

BTEMS provides tamper-resistant, verifiable digital evidence storage suitable for academic use, demonstrations, and forensic workflow simulations.
