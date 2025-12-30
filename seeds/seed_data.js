exports.seed = async knex => {
  await knex('route_groups').insert([
    { id:1, code:'NORTH', name_th:'สายเหนือ' },
    { id:2, code:'NE', name_th:'สายอีสาน' }
  ])

  await knex('stations').insert([
    { id:1, code:'A', name_th:'สถานี A' },
    { id:2, code:'M', name_th:'สถานี M' },
    { id:3, code:'K', name_th:'สถานี K' }
  ])

  await knex('lines').insert([
    { id:1, route_group_id:1, code:'N1', name_th:'เหนือหลัก' },
    { id:2, route_group_id:2, code:'NE1', name_th:'อีสานหลัก' }
  ])

  await knex('trains').insert([
    { id:1, train_no:'52', train_type:'ด่วน', line_id:1, direction:'DOWN' },
    { id:2, train_no:'111', train_type:'ธรรมดา', line_id:2, direction:'DOWN' }
  ])

  await knex('train_stops').insert([
    { train_id:1, station_id:1, seq:1, depart_time:'2025-01-01 07:00' },
    { train_id:1, station_id:2, seq:2, arrive_time:'2025-01-01 10:00', depart_time:'2025-01-01 10:30' },

    { train_id:2, station_id:2, seq:1, depart_time:'2025-01-01 11:00' },
    { train_id:2, station_id:3, seq:2, arrive_time:'2025-01-01 14:00' }
  ])
}