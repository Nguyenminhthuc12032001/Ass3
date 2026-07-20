import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';

export function createDb(filename = path.resolve('data/taskflow.db')) {
  if (filename !== ':memory:') fs.mkdirSync(path.dirname(filename), { recursive: true });
  const db = new Database(filename);
  db.pragma('foreign_keys = ON');
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (id INTEGER PRIMARY KEY, name TEXT NOT NULL, description TEXT DEFAULT '', color TEXT DEFAULT '#6D5EF5', created_at TEXT DEFAULT CURRENT_TIMESTAMP);
    CREATE TABLE IF NOT EXISTS members (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, role TEXT NOT NULL DEFAULT 'Member', avatar TEXT DEFAULT '');
    CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY, project_id INTEGER NOT NULL, assignee_id INTEGER, title TEXT NOT NULL, description TEXT DEFAULT '', status TEXT NOT NULL DEFAULT 'TODO' CHECK(status IN ('TODO','IN_PROGRESS','REVIEW','DONE')), priority TEXT NOT NULL DEFAULT 'MEDIUM' CHECK(priority IN ('LOW','MEDIUM','HIGH')), due_date TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP, updated_at TEXT DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY(project_id) REFERENCES projects(id) ON DELETE CASCADE, FOREIGN KEY(assignee_id) REFERENCES members(id) ON DELETE SET NULL);
  `);
  if (!db.prepare('SELECT COUNT(*) count FROM projects').get().count) seed(db);
  return db;
}

function seed(db) {
  const insertProject = db.prepare('INSERT INTO projects (name,description,color) VALUES (?,?,?)');
  const insertMember = db.prepare('INSERT INTO members (name,email,role,avatar) VALUES (?,?,?,?)');
  const insertTask = db.prepare('INSERT INTO tasks (project_id,assignee_id,title,description,status,priority,due_date) VALUES (?,?,?,?,?,?,?)');
  db.transaction(() => {
    insertProject.run('Website thương mại','Ra mắt phiên bản bán hàng đầu tiên','#6D5EF5');
    insertProject.run('Ứng dụng nội bộ','Số hóa quy trình vận hành','#16A085');
    insertMember.run('Nguyễn An','an@taskflow.vn','Team Leader','NA');
    insertMember.run('Trần Bình','binh@taskflow.vn','Developer','TB');
    insertMember.run('Lê Chi','chi@taskflow.vn','Designer','LC');
    insertTask.run(1,1,'Chốt phạm vi MVP','Thống nhất backlog với stakeholder','DONE','HIGH','2026-07-10');
    insertTask.run(1,3,'Thiết kế checkout','Hoàn thiện luồng desktop và mobile','IN_PROGRESS','HIGH','2026-07-24');
    insertTask.run(1,2,'Xây API sản phẩm','CRUD, lọc và phân trang','REVIEW','MEDIUM','2026-07-22');
    insertTask.run(2,2,'Phân quyền người dùng','Vai trò quản trị và nhân viên','TODO','HIGH','2026-07-28');
    insertTask.run(2,1,'Nhập dữ liệu mẫu','Chuẩn hóa danh mục ban đầu','TODO','LOW','2026-08-02');
  })();
}
