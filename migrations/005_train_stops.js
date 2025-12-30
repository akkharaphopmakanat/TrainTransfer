exports.up = knex =>
  knex.schema.createTable('train_stops', t => {
    t.increments('id')
    t.integer('train_id').references('id').inTable('trains')
    t.integer('station_id').references('id').inTable('stations')
    t.integer('seq')
    t.datetime('arrive_time')
    t.datetime('depart_time')
  })
exports.down = knex => knex.schema.dropTable('train_stops')