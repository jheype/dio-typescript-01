import { PeopleAccount } from './class/PeopleAccount'
import { CompanyAccount } from './class/CompanyAccount'
import { SpecialAccount } from './class/SpecialAccount'

const peopleAccount = new PeopleAccount(1, 'Nath', 100)
peopleAccount.deposit(100)
peopleAccount.withdraw(50)
console.log('People balance:', peopleAccount.getBalance())

const companyAccount = new CompanyAccount('DIO', 200)
companyAccount.getLoan(500)
console.log('Company balance:', companyAccount.getBalance())

const specialAccount = new SpecialAccount('JP', 300)
specialAccount.deposit(100)
console.log('Special balance:', specialAccount.getBalance())
