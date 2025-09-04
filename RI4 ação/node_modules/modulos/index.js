class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd
        this.numero = numero
    }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }
}

class Cliente {
    #cpf
    constructor(nome, cpf, endereco) {
        this.nome = nome
        this.endereco = endereco
        this.telefones = new Set()
        this.#cpf = cpf
    }

    get getMaiusNome() {
        return this.nome.toUpperCase()
    }
    get getMinNome() {
        return this.nome.toLowerCase()
    }

    get getCpf() {
        return this.#cpf
    }

    get getTelefones() {
        let listaTell = []
        for (let tel of this.telefones) {
            listaTell.push(tel.ddd.toString() + tel.numero.toString())
        }
        return listaTell
    }

    addTell = function (telefone) {
        this.telefones.add(telefone)
    }
}

class Empresa {
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.endereco = endereco
        this.nomeFantasia = nomeFantasia
        this.razaoSocial = razaoSocial
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
    }

    get getNomeSocialUp() {
        return this.nomeSocial.toUpperCase()
    }
    get getNomeSocialLower() {
        return this.nomeSocial.toLowerCase()
    }

    get getNomeFantasiaUp() {
        return this.nomeFantasia.toUpperCase()
    }
    get getNomeFantasiaLower() {
        return this.nomeFantasia.toLowerCase()
    }

    get getCnpj() {
        return this.#cnpj
    }

    get getClientes() {
        let ListCli = []
        for (let cli of this.clientes) {
            ListCli.push(cli.nome)
        }
        return ListCli
    }

    get getTelefones() {
        let listaTell = []
        for (let tel of this.telefones) {
            listaTell.push(tel.ddd.toString() + tel.numero.toString())
        }
        return listaTell
    }

    addCli = function (cliente) {
        this.clientes.add(cliente)
    }

    addTell = function (telefone) {
        this.telefones.add(telefone)
    }

    detalhes() {
        let desc = `Razão Social: ${this.razaoSocial}
Nome Fantasia: ${this.nomeFantasia}
-------------------------
`
        for (let cli of this.clientes) {
            let descricaoCli = `Nome: ${cli.nome}
Estado: ${cli.endereco.estado}, Cidade: ${cli.endereco.cidade}, Rua: ${cli.endereco.rua}, Nº: ${cli.endereco.numero}
`
            for (let tel of cli.telefones) {
                descricaoCli += `ddd: ${tel.ddd}, Numero: ${tel.numero}
`
          }
            descricaoCli += '\n'

            desc += descricaoCli
            descricaoCli = ''
        }


        return desc
    }
}

export { Cliente, Empresa, Endereco, Telefone }