import { AccountRepository } from "../repositories/AccountRepository";

/**
 * Caso de uso: Cerrar una cuenta bancaria
 * GRASP: Information Expert - Conoce las reglas de negocio para cerrar cuentas
 * GRASP: Single Responsibility - Solo se encarga de cerrar cuentas
 */
export class CloseAccount {
  constructor(private accountRepo: AccountRepository) {}

  async execute(accountId: string) {
    // Validación: solo se puede cerrar si el ID es válido
    if (!accountId) {
      throw new Error("ID de cuenta inválido");
    }

    return this.accountRepo.closeAccount(accountId);
  }
}
