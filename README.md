# Assignment A - ระบบ Blog

งาน Assignment A สำหรับระบบจัดการ Blog ที่พัฒนาครอบคลุมทั้ง Frontend และ Backend ตามข้อกำหนด

## Tech Stack ที่ใช้

- **Frontend:** Next.js (Version 15+)
- **Backend:** NestJS
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Auth:** Session-based Login (Admin Only)
- **Styling:** Vanilla CSS 

---

## วิธีติดตั้งและรันโปรเจกต์

### 1. เตรียมระบบเบื้องต้น
ตรวจสอบว่าเครื่องของคุณมี `Node.js`, `pnpm` และ `PostgreSQL` ติดตั้งอยู่

### 2. ตั้งค่าไฟล์ Environment (.env)
คัดลอกไฟล์ตัวอย่างและตั้งค่าข้อมูลตามเครื่องของคุณ:
- **Backend:** เข้าโฟลเดอร์ `backend` และสร้างไฟล์ `.env` (อ้างอิงจาก `.env.example`)
- **Frontend:** เข้าโฟลเดอร์ `frontend` และสร้างไฟล์ `.env.local` (อ้างอิงจาก `.env.example`)

### 3. เตรียมฐานข้อมูล (Database Setup)
รันคำสั่งต่อไปนี้ในโฟลเดอร์ `backend`:
```bash
pnpm install
pnpm prisma:push
pnpm seed
```
*หมายเหตุ: คำสั่ง `pnpm seed` จะสร้างบัญชี Admin ตัวอย่าง (`admin` / `admin1234`) หรือจะสร้างใหม่ก็ได้*

### 4. รันระบบ
**เปิด Terminal 2 หน้าต่าง:**

- **หน้าต่างที่ 1 (Backend):** 
```bash
cd backend
pnpm start:dev
```
*(รันที่ http://localhost:3000)*

- **หน้าต่างที่ 2 (Frontend):**
```bash
cd frontend
pnpm dev --port 3001
```
*(รันที่ http://localhost:3001)*

---

## สิ่งที่อยู่ในระบบนี้

- **หน้ารวม Blog:** แสดงรายการพร้อมระบบค้นหาและ Pagination (10 รายการต่อหน้า)
- **หน้ารายละเอียด Blog:** แสดงเนื้อหาเต็ม, รูปปก, และรูปเพิ่มเติม (สูงสุด 6 รูป)
- **ระบบ Comment:** ผู้ใช้ส่งคอมเมนต์ได้ (ต้องกรอกชื่อ และใช้ได้เฉพาะภาษาไทย+ตัวเลขเท่านั้น)
- **ระบบ Admin:** 
    - เข้าสู่ระบบเพื่อจัดการเนื้อหา
    - สร้าง/แก้ไข Blog (รวมถึง URL Slug)
    - ตั้งค่า Publish / Unpublish
    - อนุมัติ (Approve) หรือปฏิเสธ (Reject) คอมเมนต์จากผู้ใช้
---

## ข้อสมมติฐานและข้อจำกัด (Assumptions & Constraints)

1.  **Admin Role:** มี Admin เพียง role เดียวที่สามารถจัดการได้ทุกส่วน
2.  **Local Storage:** ข้อมูลรูปภาพจะถูกเก็บไว้ใน Local Storage เพื่อให้ง่ายต่อการติดตั้งและตรวจงาน
3.  **System-Managed Fields:** ข้อมูล `published_at` และ `view_count` จะถูกจัดการโดยระบบอัตโนมัติ
