const Account = require("../Account")

module.exports = class User {
    #password
    constructor(fullName, email, password) {
        this.fullName = fullName
        this.email = email
        this.#password = password
        this.account = new Account()
        
    }

    set fullName(value) {
        if(typeof value !== 'string' || value.trim().length < 10 ) {
            throw new Error('Nome inválido.')
        }

        this._fullName = value
    }

    get fullName() {
            return this._fullName
        }

    set email(value) {
        if(typeof value !== 'string' || !value.includes('@') ) {
             throw new Error('Email inválido.')
        }

        this._email = value
    }

    get email() {
        return this._email
    }

    set password(value) {
        if (typeof value !== 'string' || value.trim().length < 6) {
            throw new Error('Senha inválida.')
        }

        this.#password = value
    }

    checkPassword(value) {
      return this.#password === value
    }

    changePassword(oldPass, newPass) {
        if(!this.checkPassword(oldPass)) {
            throw new Error('Senha atual incorreta.')
        }

        this.#password = newPass

    }

}
