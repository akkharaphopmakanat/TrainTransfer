exports.up = knex =>
  knex.schema.createTable('train_segments', t => {
    t.increments('id')
    t.integer('train_id')
    t.integer('from_station_id')
    t.integer('to_station_id')
    t.datetime('depart_time')
    t.datetime('arrive_time')
  })
exports.down = knex => knex.schema.dropTable('train_segments')