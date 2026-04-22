import { Account } from "../../domain/entities/Account";

/**
 * AccountRemoteDataSource
 * Simula una fuente de datos remota (API REST)
 * GRASP: Pure Fabrication - Clase creada para desacoplar la lógica de datos
 * GRASP: Low Coupling - No depende de componentes de UI
 */

// Simulación de base de datos en memoria
let account: Account | null = null;

export class AccountRemoteDataSource {
  /**
   * Abre una nueva cuenta bancaria
   */
  async openAccount(): Promise<Account> {
    // Simula llamada a API
    await this.simulateApiDelay();

    account = {
      id: Math.random().toString(36).substring(7),
      balance: 0,
      isActive: true,
    };
    return { ...account };
  }

  /**
   * Deposita dinero en la cuenta
   */
  async deposit(accountId: string, amount: number): Promise<Account> {
    await this.simulateApiDelay();

    if (!account || !account.isActive) {
      throw new Error("Cuenta no existe o no está activa");
    }

    if (account.id !== accountId) {
      throw new Error("ID de cuenta no coincide");
    }

    account.balance += amount;
    return { ...account };
  }

  /**
   * Retira dinero de la cuenta
   */
  async withdraw(accountId: string, amount: number): Promise<Account> {
    await this.simulateApiDelay();

    if (!account || !account.isActive) {
      throw new Error("Cuenta no existe o no está activa");
    }

    if (account.id !== accountId) {
      throw new Error("ID de cuenta no coincide");
    }

    if (account.balance < amount) {
      throw new Error("Saldo insuficiente");
    }

    account.balance -= amount;
    return { ...account };
  }

  /**
   * Cierra la cuenta bancaria
   */
  async closeAccount(accountId: string): Promise<void> {
    await this.simulateApiDelay();

    if (!account) {
      throw new Error("No existe cuenta para cerrar");
    }

    if (account.id !== accountId) {
      throw new Error("ID de cuenta no coincide");
    }

    if (account.balance !== 0) {
      throw new Error("No se puede cerrar una cuenta con saldo diferente de 0");
    }

    account.isActive = false;
  }

  /**
   * Obtiene la cuenta actual
   */
  getAccount(): Account | null {
    return account ? { ...account } : null;
  }

  /**
   * Simula delay de red
   */
  private simulateApiDelay(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 500));
  }
}
