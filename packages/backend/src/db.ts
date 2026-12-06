import postgres from 'postgres'
import { config } from './config.js';

const sql: postgres.Sql = postgres({
    host: config.db.PGHOST,
    port: config.db.PGPORT,
    database: config.db.PGDATABASE,
    username: config.db.PGUSER,
    password: config.db.PGPASSWORD,
    transform: {
        undefined: null,
        column: {
            from: postgres.toCamel,
            to: postgres.fromCamel,
        },
    },
})

export default sql;

export const PG_ERRORS = {
    UNIQUE_VIOLATION: '23505',
    FOREIGN_KEY_VIOLATION: '23503',
    NOT_NULL_VIOLATION: '23502',
} as const;