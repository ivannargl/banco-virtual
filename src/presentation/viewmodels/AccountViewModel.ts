import { Account } from "../../domain/entities/Account";
import { CloseAccount } from "../../domain/usecases/CloseAccount";
import { DepositMoney } from "../../domain/usecases/DepositMoney";
import { OpenAccount } from "../../domain/usecases/OpenAccount";
import { WithdrawMoney } from "../../domain/usecases/WithdrawMoney";

/**
 * AccountViewModel
 * Implementa el patrón MVVM (Model-View-ViewModel)
 * GRASP: Controller - Coordina las operaciones del sistema
 * GRASP: Low Coupling - Las dependencias se inyectan por constructor
 * GRASP: High Cohesion - Todas las operaciones están relacionadas con cuentas
 */
export class AccountViewModel {
  private account: Account | null = null;

  constructor(
    private openAccount: OpenAccount,
    private closeAccount: CloseAccount,
    private depositMoney: DepositMoney,
    private withdrawMoney: WithdrawMoney,
  ) {}

  /**
   * Abre una nueva cuenta bancaria
   */
  async open(): Promise<Account> {
    try {
      this.account = await this.openAccount.execute();
      return this.account;
    } catch (error) {
      throw new Error(`Error al abrir cuenta: ${error}`);
    }
  }

  /**
   * Deposita dinero en la cuenta
   */
  async deposit(amount: number): Promise<Account> {
    if (!this.account) {
      throw new Error("No hay cuenta activa");
    }

    try {
      this.account = await this.depositMoney.execute(this.account.id, amount);
      return this.account;
    } catch (error) {
      throw new Error(`Error al depositar: ${error}`);
    }
  }

  /**
   * Retira dinero de la cuenta
   */
  async withdraw(amount: number): Promise<Account> {
    if (!this.account) {
      throw new Error("No hay cuenta activa");
    }

    try {
      this.account = await this.withdrawMoney.execute(this.account.id, amount);
      return this.account;
    } catch (error) {
      throw new Error(`Error al retirar: ${error}`);
    }
  }

  /**
   * Cierra la cuenta bancaria
   */
  async close(): Promise<void> {
    if (!this.account) {
      throw new Error("No hay cuenta activa");
    }

    try {
      await this.closeAccount.execute(this.account.id);
      this.account = null;
    } catch (error) {
      throw new Error(`Error al cerrar cuenta: ${error}`);
    }
  }

  /**
   * Obtiene la cuenta actual
   */
  getAccount(): Account | null {
    return this.account;
  }
}
