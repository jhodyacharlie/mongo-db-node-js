const mongoose = require('mongoose');

const uri = "mongodb+srv://Charlie_db_user:Charlie333@digital-banking-cluster.ow83gls.mongodb.net/?appName=digital-banking-cluster";

async function connectDB() {
    try {
        await mongoose.connect(uri);
        console.log("✅ Berhasil terhubung ke MongoDB Atlas!");
        
        // Letakkan kode untuk operasi database (seperti insert/find) di sini 
        // atau panggil fungsi lain setelah baris ini.
    } catch (err) {
        console.error("❌ Gagal terhubung:", err.message);
    }
}

connectDB();
