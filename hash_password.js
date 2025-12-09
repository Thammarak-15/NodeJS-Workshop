// ต้องติดตั้ง bcrypt ก่อน: npm install bcrypt
const bcrypt = require('bcrypt');
const passwordToHash = '1234'; // <<< เปลี่ยนเป็นรหัสผ่าน Admin ที่คุณต้องการ!

async function hashAdminPassword() {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(passwordToHash, salt);
    
    // **คัดลอกค่านี้ไปใช้ในขั้นตอนที่ 2**
    console.log('Hashed Password สำหรับ Admin คือ:');
    console.log(hashedPassword);
}

hashAdminPassword();