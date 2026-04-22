import { AccountRepository } from "../repositories/AccountRepository";

/**
 * Caso de uso: Retirar dinero de una cuenta
 * GRASP: Information Expert - La lógica de negocio está donde están los datos
 * GRASP: Single Responsibility - Solo se encarga de retirar dinero
 */
export class WithdrawMoney {
  constructor(private accountRepo: AccountRepository) {}

  async execute(accountId: string, amount: number) {
    // Validación de negocio
    if (amount <= 0) {
      throw new Error("El monto debe ser mayor a 0");
    }

    if (amount > 10000) {
      throw new Error("El monto máximo de retiro es $10,000");
    }

    return this.accountRepo.withdraw(accountId, amount);
  }
}
