const mysql = require('mysql2/promise')

const connection = mysql.createPool({
    host:'localhost',
    user:'root',
    database:'estacionamento',
    password:''
})

async function obterVeiculos()
{
    const sql = 'select * from veiculos'
    const {fields, rows} = await connection.execute('sql')

    console.log(fields)
    console.log(rows)

    return rows;
}
// await connection.eexcute('select * from veiculos') retorna dois valores, senão, não pode [fields, rows]

async function incluirVeiculo(placa, modelo, cor, tipo)
{
    const sql = 'insert into veiculos (placa, modelo, cor, tinta) values (?,?,?,?)' // interrogação pra cada campo
    const [result] = await connection.execute(sql, [placa, modelo, cor, tipo]) // pontos para substituir o interrogação

    console.log[result]
}

module.exports =  {
    obterVeiculos
}
// passando a função veiculos