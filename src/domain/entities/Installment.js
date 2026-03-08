module.exports = class Installment {
    constructor(price, number, situation = 'pending') {
        this.price = price
        this.number = number
        this.situation = situation
    }

    markAsPaid() {
        if(this.situation === 'pending') {
            this.situation = 'paid'
        } else {
            throw new Error('O pagamento ja foi efetuado.')
        }
    }
   
}
