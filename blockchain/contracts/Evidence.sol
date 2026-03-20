// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract EvidenceRegistry {

    struct Evidence {
        string fileHash;
        uint256 timestamp;
        address submitter;
    }

    mapping(string => Evidence) private records;

    function storeHash(string memory evidenceId, string memory fileHash) public {
        require(bytes(records[evidenceId].fileHash).length == 0, "Already exists");

        records[evidenceId] = Evidence({
            fileHash: fileHash,
            timestamp: block.timestamp,
            submitter: msg.sender
        });
    }

    function getHash(string memory evidenceId)
        public
        view
        returns (string memory, uint256, address)
    {
        require(bytes(records[evidenceId].fileHash).length != 0, "Not found");

        Evidence memory e = records[evidenceId];
        return (e.fileHash, e.timestamp, e.submitter);
    }
}