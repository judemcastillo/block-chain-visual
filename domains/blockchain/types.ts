import crypto from "crypto";

class Transaction {
	constructor(
		public payer: string,
		public payee: string,
		public amount: number
	) {}
	toString(): string {
		return JSON.stringify(this);
	}
}
class Block {
	constructor(
		public prevHash: string,
		public transactions: Transaction,
		public ts = Date.now()
	) {}
}
