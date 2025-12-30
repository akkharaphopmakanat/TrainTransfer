exports.up = knex =>
  knex.schema.createTable('lines', t => {
    t.increments('id')
    t.integer('route_group_id').references('id').inTable('route_groups')
    t.string('code')
    t.string('name_th')
  })
exports.down = knex => knex.schema.dropTable('lines')