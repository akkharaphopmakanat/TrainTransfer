exports.up = knex =>
  knex.schema.createTable('route_groups', t => {
    t.increments('id')
    t.string('code').unique()
    t.string('name_th')
  })
exports.down = knex => knex.schema.dropTable('route_groups')