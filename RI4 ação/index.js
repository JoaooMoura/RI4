import { Cliente, Empresa, Endereco, Telefone } from 'modulos'

let end1 = new Endereco('SP', 'SJC', 'Rua Moscou', 103)
let end2 = new Endereco('SP', 'Taubate', 'Rua do Cão', 666)
let end3 = new Endereco('SP', 'Caçapava', 'Rua dos Veados', 24)
let end4 = new Endereco('SP', 'SJC', 'Rua no mei do mato', 101)
let end5 = new Endereco('Runiterra', 'Summonos Rift', 'Bandópolis', 71421)
let end6 = new Endereco('SC', 'SEILA', 'Rua dos pikachu', 999221)

let tel1 = new Telefone(12, 988456100)
let tel2 = new Telefone(12, 969696969)
let tel3 = new Telefone(24, 924242424)
let tel4 = new Telefone(12, 86741602)

let cli1 = new Cliente('João Moura', '561.931.008-65', end1)
let cli2 = new Cliente('Enzo Code', '666.666.666-69', end2)
let cli3 = new Cliente('Ana', '242.424.242-42', end3)
let cli4 = new Cliente('Rebeca', '111.222.333-44', end4)
let cli5 = new Cliente('Sette', '931.542.778-78', end5)


cli1.addTell(tel1)
cli1.addTell(tel2)

cli2.addTell(tel3)
cli2.addTell(tel4)

cli3.addTell(tel2)
cli3.addTell(tel4)

cli4.addTell(tel1)
cli4.addTell(tel3)

cli5.addTell(tel2)
cli5.addTell(tel4)

let emp1 = new Empresa('Riot Games LTDA', 'Rito Gomes', '4002', end6)

emp1.addCli(cli1)
emp1.addCli(cli2)
emp1.addCli(cli3)
emp1.addCli(cli4)
emp1.addCli(cli5)

emp1.addTell(tel3)
emp1.addTell(tel2)

console.log(emp1.detalhes())