import { Account } from "../../domain/entities/Account";
import { AccountRepository } from "../../domain/repositories/AccountRepository";
import { AccountRemoteDataSource } from "../datasources/AccountRemoteDataSource";

/**
 * AccountRepositoryImpl
 * Implementación del patrón Repository
 * GRASP: Indirection - Actúa como intermediario entre el dominio y la infraestructura
 * GRASP: Protected Variations - Protege al dominio de cambios en la fuente de datos
 */
export class AccountRepositoryImpl implements AccountRepository {
  // GRASP: Creator - El repository crea/gestiona las operaciones con el DataSource
  constructor(private dataSource: AccountRemoteDataSource) {}

  openAccount(): Promise<Account> {
    return this.dataSource.openAccount();
  }

  closeAccount(accountId: string): Promise<void> {
    return this.dataSource.closeAccount(accountId);
  }

  deposit(accountId: string, amount: number): Promise<Account> {
    return this.dataSource.deposit(accountId, amount);
  }

  withdraw(accountId: string, amount: number): Promise<Account> {
    return this.dataSource.withdraw(accountId, amount);
  }
}
