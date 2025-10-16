// controllers/authController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// --- 1. สมัครสมาชิก (Register) ---
exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. ปั่นรหัสผ่านให้เละ (Hash)
    const hashedPassword = await bcrypt.hash(password, 10); // 10 คือความซับซ้อน

    // 2. สร้าง User ใหม่ลง Database
    const newUser = await prisma.user.create({
      data: {
        email: email,
        password: hashedPassword, // เก็บตัวที่ hash แล้ว
      },
    });

    res.status(201).json({ message: 'User created successfully', userId: newUser.id });
  } catch (error) {
    // ถ้าอีเมลซ้ำ (P2002 คือรหัส Error ของ Prisma)
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Email already exists.' });
    }
    res.status(500).json({ error: 'Cannot register user' });
  }
};

// --- 2. เข้าสู่ระบบ (Login) ---
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. ค้นหา User ด้วยอีเมล
    const user = await prisma.user.findUnique({
      where: { email: email },
    });

    // ถ้าไม่เจอ User
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' }); // 401 Unauthorized
    }

    // 2. ตรวจสอบรหัสผ่าน (เทียบตัวที่ส่งมา กับ ตัวที่ hash ไว้ใน DB)
    const isPasswordMatch = await bcrypt.compare(password, user.password);

    // ถ้ารหัสผ่านไม่ตรง
    if (!isPasswordMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // 3. สร้าง "ตราประทับ" (JWT Token)
    // เราจะใส่ id และ email ของ user ไว้ใน Token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET, // นี่คือ "กุญแจลับ" ที่ใช้สร้าง Token
      { expiresIn: '1h' } // Token นี้มีอายุ 1 ชั่วโมง
    );

    // 4. ส่ง Token กลับไปให้ User (Flutter)
    res.status(200).json({
      message: 'Login successful',
      token: token,
    });
  } catch (error) {
    res.status(500).json({ error: 'Cannot login user' });
  }
};