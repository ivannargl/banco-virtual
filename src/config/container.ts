// Dependency Injection Container
// Este archivo implementa el patrón de Inyección de Dependencias
// GRASP: Creator, Low Coupling, High Cohesion

import { AccountRemoteDataSource } from "../infrastructure/datasources/AccountRemoteDataSource";
import { AccountRepositoryImpl } from "../infrastructure/repositories/AccountRepositoryImpl";

import { CloseAccount } from "../domain/usecases/CloseAccount";
import { DepositMoney } from "../domain/usecases/DepositMoney";
import { OpenAccount } from "../domain/usecases/OpenAccount";
import { WithdrawMoney } from "../domain/usecases/WithdrawMoney";
import { AccountViewModel } from "../presentation/viewmodels/AccountViewModel";

// Creación de la capa de datos (DataSource)
const dataSource = new AccountRemoteDataSource();

// Creación del repositorio (Patrón Repository)
// GRASP: Indirection - El repositorio actúa como intermediario
const accountRepository = new AccountRepositoryImpl(dataSource);

// Creación de los casos de uso (Clean Architecture)
// GRASP: High Cohesion - Cada caso de uso tiene una responsabilidad única
export const openAccountUseCase = new OpenAccount(accountRepository);
export const closeAccountUseCase = new CloseAccount(accountRepository);
export const depositMoneyUseCase = new DepositMoney(accountRepository);
export const withdrawMoneyUseCase = new WithdrawMoney(accountRepository);

// Creación del ViewModel (MVVM Pattern)
// GRASP: Controller - El ViewModel controla la lógica de presentación
// GRASP: Low Coupling - Las dependencias se inyectan, no se crean internamente
export const accountViewModel = new AccountViewModel(
  openAccountUseCase,
  closeAccountUseCase,
  depositMoneyUseCase,
  withdrawMoneyUseCase,
);
