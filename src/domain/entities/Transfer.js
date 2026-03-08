module.exports = class Transfer {
    constructor(fromAccount, toAccount, price) {
        this.fromAccount = fromAccount
        this.toAccount = toAccount
        this.price = price
        this.createdAt = new Date()
    }

}
