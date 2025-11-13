// mysql2/promise: Promise 기반 API (async/await 사용 용이)
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

// 커넥션 풀 생성
// - 매 요청마다 DB 연결을 새로 열지 않고 풀에서 꺼내 사용
// - waitForConnections: 풀에 여유가 없으면 대기
// - connectionLimit: 동시 연결 최대 수
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    // timezone 설정. 'Z'는 UTC
    timezone: 'Z',
});

// 다른 모듈에서 import 할 수 있도록 export default
export default pool;
