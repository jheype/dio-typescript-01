export abstract class DioAccount {
  private readonly name: string
  private readonly accountNumber: number
  private balance: number = 0
  private status: boolean = true

  constructor(name: string, accountNumber: number) {
    this.name = name
    this.accountNumber = accountNumber
  }

  protected getBalanceValue(): number {
    return this.balance
  }

  protected setBalance(value: number): void {
    this.balance = value
  }

  protected validateStatus(): boolean {
    if (!this.status) {
      throw new Error('Conta inválida')
    }
    return true
  }

  deposit(amount: number): void {
    this.validateStatus()
    this.balance += amount
  }

  withdraw(amount: number): void {
    this.validateStatus()

    if (this.balance < amount) {
      throw new Error('Saldo insuficiente')
    }

    this.balance -= amount
  }

  getBalance(): number {
    return this.balance
  }
}
