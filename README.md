# Project Digital Bank POO

Projeto de estudo em JavaScript orientado a objetos para simular operações bancárias básicas.

## Estrutura do projeto

```
project-digital-banck-poo/
	src/
		app/
			App.js
		domain/
			Account.js
			entities/
				Deposit.js
				Installment.js
				Loan.js
				Transfer.js
				User.js
		index.js
	README.md
```

## Funcionalidades parciais implementadas

- Criação de usuário com conta automática
- Depósito em conta
- Saque com validação de saldo
- Transferência entre contas
- Solicitação de empréstimo
- Geração de parcelas do empréstimo
- Pagamento de parcela específica

## Regras e validações já existentes

- Validação de valores numéricos positivos nas operações financeiras
- Validação básica de nome, e-mail e senha no usuário
- Controle de saldo privado em `Account`
- Controle de ID incremental de contas

## Como executar

No diretório do projeto, execute:

```bash
node src/index.js
```

## Próximos passos sugeridos

- Melhorar validações de domínio (ex.: vínculo do empréstimo com a conta)
- Criar classe `Bank` para orquestração do sistema
- Adicionar testes automatizados