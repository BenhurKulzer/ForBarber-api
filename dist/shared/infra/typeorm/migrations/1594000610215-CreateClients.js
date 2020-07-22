"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

var _typeorm = require("typeorm");

class CreateClients1594000610215 {
  async up(queryRunner) {
    await queryRunner.createTable(new _typeorm.Table({
      name: 'clients',
      columns: [{
        name: 'id',
        type: 'uuid',
        isPrimary: true,
        generationStrategy: 'uuid',
        default: 'uuid_generate_v4()'
      }, {
        name: 'cnpj',
        type: 'varchar',
        isUnique: true
      }, {
        name: 'atividade',
        type: 'varchar'
      }, {
        name: 'razaosocial',
        type: 'varchar'
      }, {
        name: 'nomefantasia',
        type: 'varchar'
      }, {
        name: 'responsavel',
        type: 'varchar'
      }, {
        name: 'telefone',
        type: 'varchar'
      }, {
        name: 'email',
        type: 'varchar'
      }, {
        name: 'cep',
        type: 'varchar',
        length: '11'
      }, {
        name: 'endereco',
        type: 'varchar'
      }, {
        name: 'numero',
        type: 'varchar'
      }, {
        name: 'complemento',
        type: 'varchar'
      }, {
        name: 'bairro',
        type: 'varchar'
      }, {
        name: 'cidade',
        type: 'varchar'
      }, {
        name: 'estado',
        type: 'varchar',
        length: '2'
      }, {
        name: 'prazo_contrato',
        type: 'varchar'
      }, {
        name: 'valor_mensalidade',
        type: 'varchar'
      }, {
        name: 'dia_vencimento',
        type: 'varchar'
      }, {
        name: 'created_at',
        type: 'timestamp',
        default: 'now()'
      }, {
        name: 'updated_at',
        type: 'timestamp',
        default: 'now()'
      }]
    }));
  }

  async down(queryRunner) {
    await queryRunner.dropTable('clients');
  }

}

exports.default = CreateClients1594000610215;