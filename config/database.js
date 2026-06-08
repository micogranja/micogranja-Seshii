const initSqlJs = require('sql.js');
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, '..', 'db.sqlite3');

let db;
let SQL;

// Wrapper that mimics better-sqlite3 API: prepare().run/get/all
function wrapDb(rawDb) {
    const wrapper = {
        _db: rawDb,
        exec(sql) { rawDb.run(sql); save(); },
        prepare(sql) {
            return {
                run(...params) {
                    const stmt = rawDb.prepare(sql);
                    stmt.bind(params.flat());
                    stmt.step();
                    stmt.free();
                    save();
                    return { changes: rawDb.getRowsModified(), lastInsertRowid: getLastId(rawDb) };
                },
                get(...params) {
                    const stmt = rawDb.prepare(sql);
                    stmt.bind(params.flat());
                    if (stmt.step()) {
                        const cols = stmt.getColumnNames();
                        const vals = stmt.get();
                        stmt.free();
                        const row = {};
                        cols.forEach((c, i) => row[c] = vals[i]);
                        return row;
                    }
                    stmt.free();
                    return undefined;
                },
                all(...params) {
                    const results = [];
                    const stmt = rawDb.prepare(sql);
                    stmt.bind(params.flat());
                    while (stmt.step()) {
                        const cols = stmt.getColumnNames();
                        const vals = stmt.get();
                        const row = {};
                        cols.forEach((c, i) => row[c] = vals[i]);
                        results.push(row);
                    }
                    stmt.free();
                    return results;
                }
            };
        },
        pragma(val) {
            rawDb.run(`PRAGMA ${val}`);
        },
        transaction(fn) {
            return (...args) => {
                rawDb.run('BEGIN');
                try {
                    const result = fn(...args);
                    rawDb.run('COMMIT');
                    save();
                    return result;
                } catch (e) {
                    rawDb.run('ROLLBACK');
                    throw e;
                }
            };
        }
    };
    return wrapper;
}

function getLastId(rawDb) {
    const stmt = rawDb.prepare('SELECT last_insert_rowid() as id');
    stmt.step();
    const id = stmt.get()[0];
    stmt.free();
    return id;
}

function save() {
    if (db) {
        const data = db._db.export();
        const buffer = Buffer.from(data);
        fs.writeFileSync(DB_PATH, buffer);
    }
}

function getDb() {
    if (!db) {
        if (!SQL) throw new Error('Database not initialized. Call initDb() first.');
        let rawDb;
        if (fs.existsSync(DB_PATH)) {
            const buffer = fs.readFileSync(DB_PATH);
            rawDb = new SQL.Database(buffer);
        } else {
            rawDb = new SQL.Database();
        }
        db = wrapDb(rawDb);
        db.pragma('foreign_keys = ON');
        createTables();
    }
    return db;
}

async function initDb() {
    SQL = await initSqlJs();
    return getDb();
}

function createTables() {
    db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            first_name TEXT DEFAULT '',
            last_name TEXT DEFAULT '',
            role TEXT DEFAULT 'client' CHECK(role IN ('admin','researcher','client')),
            bio TEXT DEFAULT '',
            institution TEXT DEFAULT '',
            phone TEXT DEFAULT '',
            avatar TEXT DEFAULT '',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS research_projects (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            title_en TEXT DEFAULT '',
            slug TEXT UNIQUE NOT NULL,
            description TEXT NOT NULL,
            description_en TEXT DEFAULT '',
            image TEXT DEFAULT '',
            start_date TEXT NOT NULL,
            end_date TEXT,
            is_active INTEGER DEFAULT 1,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS project_researchers (
            project_id INTEGER NOT NULL,
            user_id INTEGER NOT NULL,
            PRIMARY KEY (project_id, user_id),
            FOREIGN KEY (project_id) REFERENCES research_projects(id) ON DELETE CASCADE,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS studies (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            title_en TEXT DEFAULT '',
            slug TEXT UNIQUE NOT NULL,
            abstract TEXT NOT NULL,
            abstract_en TEXT DEFAULT '',
            content TEXT NOT NULL,
            content_en TEXT DEFAULT '',
            image TEXT DEFAULT '',
            document TEXT DEFAULT '',
            project_id INTEGER,
            author_id INTEGER NOT NULL,
            is_published INTEGER DEFAULT 0,
            published_at DATETIME,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (project_id) REFERENCES research_projects(id) ON DELETE SET NULL,
            FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            name_en TEXT DEFAULT '',
            slug TEXT UNIQUE NOT NULL,
            description TEXT DEFAULT ''
        );

        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            name_en TEXT DEFAULT '',
            slug TEXT UNIQUE NOT NULL,
            description TEXT NOT NULL,
            description_en TEXT DEFAULT '',
            price REAL NOT NULL,
            image TEXT DEFAULT '',
            category_id INTEGER,
            stock INTEGER DEFAULT 0,
            is_active INTEGER DEFAULT 1,
            is_featured INTEGER DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
        );

        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            status TEXT DEFAULT 'pending' CHECK(status IN ('pending','confirmed','shipped','delivered','cancelled')),
            total REAL DEFAULT 0,
            address TEXT NOT NULL,
            notes TEXT DEFAULT '',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS order_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            quantity INTEGER DEFAULT 1,
            price REAL NOT NULL,
            FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
            FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS cultivation_methods (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            name_en TEXT DEFAULT '',
            slug TEXT UNIQUE NOT NULL,
            description TEXT DEFAULT '',
            description_en TEXT DEFAULT ''
        );

        CREATE TABLE IF NOT EXISTS guides (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            title_en TEXT DEFAULT '',
            slug TEXT UNIQUE NOT NULL,
            summary TEXT NOT NULL,
            summary_en TEXT DEFAULT '',
            content TEXT NOT NULL,
            content_en TEXT DEFAULT '',
            image TEXT DEFAULT '',
            method_id INTEGER,
            difficulty TEXT DEFAULT 'beginner' CHECK(difficulty IN ('beginner','intermediate','advanced')),
            author_id INTEGER NOT NULL,
            is_published INTEGER DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (method_id) REFERENCES cultivation_methods(id) ON DELETE SET NULL,
            FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS article_categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            name_en TEXT DEFAULT '',
            slug TEXT UNIQUE NOT NULL
        );

        CREATE TABLE IF NOT EXISTS tags (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            name_en TEXT DEFAULT '',
            slug TEXT UNIQUE NOT NULL
        );

        CREATE TABLE IF NOT EXISTS articles (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            title_en TEXT DEFAULT '',
            slug TEXT UNIQUE NOT NULL,
            excerpt TEXT NOT NULL,
            excerpt_en TEXT DEFAULT '',
            content TEXT NOT NULL,
            content_en TEXT DEFAULT '',
            image TEXT DEFAULT '',
            category_id INTEGER,
            author_id INTEGER NOT NULL,
            is_published INTEGER DEFAULT 0,
            published_at DATETIME,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (category_id) REFERENCES article_categories(id) ON DELETE SET NULL,
            FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS article_tags (
            article_id INTEGER NOT NULL,
            tag_id INTEGER NOT NULL,
            PRIMARY KEY (article_id, tag_id),
            FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE,
            FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS contact_messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            subject TEXT NOT NULL,
            message TEXT NOT NULL,
            is_read INTEGER DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    `);
}

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

module.exports = { getDb, initDb };
