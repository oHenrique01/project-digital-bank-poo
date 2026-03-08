const Deposit = require("./entities/Deposit")
const Loan = require("./entities/Loan")
const Transfer = require("./entities/Transfer")

module.exports = class Account {
    #balance = 0
    #id
    static #lastId = 1

    constructor() {
        this.#id = Account.#lastId++
        this.deposits = []
        this.loans = []
        this.transfers = []
    }

    static numberValidator(num) {
        if(typeof num !== 'number' || Number.isNaN(num) || num <= 0) {
            throw new Error('Valor inválido.')
        }
    }

    get id() {
        return this.#id
    }

    get balance() {
        return this.#balance
    }

    withdraw(price) {
        Account.numberValidator(price)

        if (this.#balance >= price) {
            this.#balance -= price

        } else {
            throw new Error('Saldo insuficiente.') 
        }       
    }

    transfer(toAccount, price) {
        Account.numberValidator(price)

        if(!(toAccount instanceof Account)) {
            throw new Error('Conta de destino inválida.')

        } else {
            this.withdraw(price)

            toAccount.deposit(price)

            const newTransfer = new Transfer(this, toAccount, price)

            this.transfers.push(newTransfer)
            toAccount.transfers.push(newTransfer)
        }
    }

    deposit(value) {
        Account.numberValidator(value)

        const newDeposit = new Deposit(value)
        this.deposits.push(newDeposit)

        this.#balance += value
    }

    loan(description, price, numberOfInstallment) {
        Account.numberValidator(price)
        Account.numberValidator(numberOfInstallment)
        

        if(typeof description !== 'string') {
            throw new Error('Descrição invalida.') 

        } else if(description.trim().length === 0) {
            throw new Error('Insira uma descrição.')

        } else {
            const newLoan = new Loan(description, price, numberOfInstallment)
            this.loans.push(newLoan)

            this.#balance += price
        } 
  
    }

    payLoanInstallment(loan, number) {
        const installment = loan.findInstallment(number)

        this.withdraw(installment.price)

        installment.markAsPaid()
    }

}
