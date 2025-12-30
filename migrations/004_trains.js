exports.up = knex =>
  knex.schema.createTable('trains', t => {
    t.increments('id')
    t.string('train_no')
    t.string('train_type')
    t.integer('line_id').references('id').inTable('lines')
    t.enu('direction', ['UP','DOWN'])
  })
exports.down = knex => knex.schema.dropTable('trains')