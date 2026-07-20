import test from 'node:test'; import assert from 'node:assert/strict'; import request from 'supertest'; import { createDb } from '../src/db.js'; import { createApp } from '../src/app.js';
const db=createDb(':memory:'); const app=createApp(db);
test('GET /api/tasks trả danh sách mẫu',async()=>{const r=await request(app).get('/api/tasks');assert.equal(r.status,200);assert.ok(r.body.length>=5)});
test('POST /api/tasks kiểm tra dữ liệu bắt buộc',async()=>{const r=await request(app).post('/api/tasks').send({});assert.equal(r.status,400)});
test('tạo, cập nhật và xóa công việc',async()=>{let r=await request(app).post('/api/tasks').send({project_id:1,title:'Test API',priority:'LOW'});assert.equal(r.status,201);const id=r.body.id;r=await request(app).patch(`/api/tasks/${id}`).send({status:'DONE'});assert.equal(r.body.status,'DONE');r=await request(app).delete(`/api/tasks/${id}`);assert.equal(r.status,204)});
test('lọc công việc theo trạng thái',async()=>{const r=await request(app).get('/api/tasks?status=DONE');assert.ok(r.body.every(t=>t.status==='DONE'))});
