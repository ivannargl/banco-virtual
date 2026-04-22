import { AccountRepository } from "../repositories/AccountRepository";

export class OpenAccount {
  constructor(private accountRepo: AccountRepository) {}

  execute() {
    return this.accountRepo.openAccount();
  }
}
