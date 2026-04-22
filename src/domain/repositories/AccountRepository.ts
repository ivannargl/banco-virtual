import { Account } from "../entities/Account";

export interface AccountRepository {
  openAccount(): Promise<Account>;
  closeAccount(accountId: string): Promise<void>;
  deposit(accountId: string, amount: number): Promise<Account>;
  withdraw(accountId: string, amount: number): Promise<Account>;
}
