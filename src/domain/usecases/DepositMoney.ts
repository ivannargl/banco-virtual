import { AccountRepository } from "../repositories/AccountRepository";

export class DepositMoney {
  constructor(private accountRepo: AccountRepository) {}

  execute(accountId: string, amount: number) {
    if (amount <= 0) {
      throw new Error("El monto debe ser mayor a 0");
    }

    return this.accountRepo.deposit(accountId, amount);
  }
}
