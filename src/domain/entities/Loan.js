const Installment = require("./Installment")

module.exports = class Loan {
    static #interestRate = 1.05

    constructor(description, price, numberOfInstallment) {
        this.description = description
        this.price = price 

        this.#validateNumberOfInstallment(numberOfInstallment)
        this.numberOfInstallment = numberOfInstallment
        
        this.priceWithInterest = this.calculateValueWithInstallmentRate()
        this.installmentList = []

        this.generateInstallments()
        
        this.createdAt = new Date()
    }

    static get interestRate() {
        return this.#interestRate
    }

    findInstallment(number) {
        const installment = this.installmentList.find(n => n.number === number)

        if(!installment) {
            throw new Error('Parcela não encontrada.')
            
        } else {
            return installment
        }
    }

    static setInterestRatePercent(value) {
        this.#interestRate = 1 + (value / 100)
    }

    calculateValueWithInstallmentRate() {
        return this.price * Loan.interestRate      
    }

    calculateInstallment() {
        return this.priceWithInterest / this.numberOfInstallment
    }

    generateInstallments() {
        const installmentValue = this.calculateInstallment()

        for (let i = 1; i <= this.numberOfInstallment; i++) {
            const newInst = new Installment(installmentValue, i)

            this.installmentList.push(newInst)
        }
    }

    #validateNumberOfInstallment(value) {
        if(typeof value !== 'number' || Number.isNaN(value) || !(Number.isInteger(value)) || value <= 0 ) {
            throw new Error('Valor de parcela invalida.')
        } 
    }

}
