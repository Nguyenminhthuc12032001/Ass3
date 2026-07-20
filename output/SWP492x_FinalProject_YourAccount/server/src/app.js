import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { createDb } from './db.js';

export function createApp(db = createDb(process.env.DB_FILE)) {
  const app = express();
  app.use(helmet()); app.use(cors()); app.use(express.json());
  const taskSelect = `SELECT t.*, p.name project_name, p.color project_color, m.name assignee_name, m.avatar assignee_avatar FROM tasks t JOIN projects p ON p.id=t.project_id LEFT JOIN members m ON m.id=t.assignee_id`;
  app.get('/api/health', (_req,res)=>res.json({ok:true}));
  app.get('/api/projects', (_req,res)=>res.json(db.prepare('SELECT * FROM projects ORDER BY created_at DESC').all()));
  app.post('/api/projects', (req,res,next)=>{ try { const name=String(req.body.name||'').trim(); if(!name) return res.status(400).json({message:'Tên dự án là bắt buộc'}); const r=db.prepare('INSERT INTO projects (name,description,color) VALUES (?,?,?)').run(name,req.body.description||'',req.body.color||'#6D5EF5'); res.status(201).json(db.prepare('SELECT * FROM projects WHERE id=?').get(r.lastInsertRowid)); } catch(e){next(e)} });
  app.get('/api/members', (_req,res)=>res.json(db.prepare('SELECT * FROM members ORDER BY name').all()));
  app.get('/api/tasks', (req,res)=>{ const where=[], params=[]; for(const [key,col] of [['project','t.project_id'],['assignee','t.assignee_id'],['priority','t.priority'],['status','t.status']]) if(req.query[key]){where.push(`${col}=?`);params.push(req.query[key])} if(req.query.q){where.push('(t.title LIKE ? OR t.description LIKE ?)');params.push(`%${req.query.q}%`,`%${req.query.q}%`)} res.json(db.prepare(`${taskSelect} ${where.length?'WHERE '+where.join(' AND '):''} ORDER BY CASE t.priority WHEN 'HIGH' THEN 1 WHEN 'MEDIUM' THEN 2 ELSE 3 END, t.due_date`).all(...params)); });
  app.get('/api/stats', (_req,res)=>{ const totals=db.prepare(`SELECT COUNT(*) total, SUM(status='DONE') done, SUM(status='IN_PROGRESS') in_progress, SUM(status='REVIEW') review FROM tasks`).get(); const byStatus=db.prepare('SELECT status, COUNT(*) value FROM tasks GROUP BY status').all(); res.json({...totals,byStatus}); });
  app.post('/api/tasks', (req,res,next)=>{ try { const {project_id,assignee_id,title,description='',status='TODO',priority='MEDIUM',due_date=null}=req.body; if(!title?.trim()||!project_id) return res.status(400).json({message:'Tiêu đề và dự án là bắt buộc'}); const r=db.prepare('INSERT INTO tasks (project_id,assignee_id,title,description,status,priority,due_date) VALUES (?,?,?,?,?,?,?)').run(project_id,assignee_id||null,title.trim(),description,status,priority,due_date||null); res.status(201).json(db.prepare(`${taskSelect} WHERE t.id=?`).get(r.lastInsertRowid)); } catch(e){next(e)} });
  app.patch('/api/tasks/:id', (req,res,next)=>{ try { const current=db.prepare('SELECT * FROM tasks WHERE id=?').get(req.params.id); if(!current) return res.status(404).json({message:'Không tìm thấy công việc'}); const nextTask={...current,...req.body}; db.prepare(`UPDATE tasks SET project_id=?,assignee_id=?,title=?,description=?,status=?,priority=?,due_date=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).run(nextTask.project_id,nextTask.assignee_id||null,nextTask.title,nextTask.description,nextTask.status,nextTask.priority,nextTask.due_date||null,req.params.id); res.json(db.prepare(`${taskSelect} WHERE t.id=?`).get(req.params.id)); } catch(e){next(e)} });
  app.delete('/api/tasks/:id', (req,res)=>{ const r=db.prepare('DELETE FROM tasks WHERE id=?').run(req.params.id); res.status(r.changes?204:404).end(); });
  app.use((err,_req,res,_next)=>{ console.error(err); res.status(500).json({message:'Lỗi máy chủ'}); });
  return app;
}
