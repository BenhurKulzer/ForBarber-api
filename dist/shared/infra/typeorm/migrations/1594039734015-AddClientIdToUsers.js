"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

var _typeorm = require("typeorm");

class AddClientIdToUsers1594039734015 {
  async up(queryRunner) {
    await queryRunner.addColumn('users', new _typeorm.TableColumn({
      name: 'client_id',
      type: 'uuid',
      isNullable: true
    }));
    await queryRunner.createForeignKey('users', new _typeorm.TableForeignKey({
      name: 'ClientUser',
      columnNames: ['client_id'],
      referencedTableName: 'clients',
      referencedColumnNames: ['id'],
      onDelete: 'SET NULL',
      onUpdate: 'CASCADE'
    }));
  }

  async down(queryRunner) {
    await queryRunner.dropForeignKey('users', 'ClientUser');
    await queryRunner.dropColumn('users', 'client_id');
  }

}

exports.default = AddClientIdToUsers1594039734015;