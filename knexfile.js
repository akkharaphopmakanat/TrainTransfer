module.exports = {
  development: {
    client: 'sqlite3',
    connection: { filename: './db.sqlite' },
    useNullAsDefault: true,
    migrations: { directory: './migrations' },
    seeds: { directory: './seeds' }
  },
  production: {
    client: 'pg',
    connection: process.env.DATABASE_URL
  }
}