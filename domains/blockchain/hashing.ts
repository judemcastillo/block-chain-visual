// domain/blockchain/hashing.ts
import crypto from "crypto";

export function calculateHash(payload: string): string {
	return crypto.createHash("sha256").update(payload).digest("hex");
}
