const fs = require('fs');
const FILE_PATH = 'C:/Users/Admin/Desktop/WorkFlowN8N/auto_post_video.json';

try {
    let content = fs.readFileSync(FILE_PATH, 'utf8');

    // Danh sách các cặp lỗi: [Từ bị lỗi (anchor), Từ đúng]
    const replacements = {
        'ng Facebook?': 'Đăng Facebook?',
        'ng YouTube?': 'Đăng YouTube?',
        'qua Facebook': 'Bỏ qua Facebook',
        'qua YouTube': 'Bỏ qua YouTube',
        'Video \u0111\u00e3 \u0111\u1ee3c x': 'Video đã được xử lý và đăng thành công!'
    };

    console.log('--- Đang kiểm tra và sửa lỗi encoding ---');

    Object.entries(replacements).forEach(([broken, correct]) => {
        if (content.includes(broken)) {
            // Tìm chuỗi bao quanh trong dấu ngoặc kép để thay thế chính xác
            const regex = new RegExp(`"[^"]*${broken.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^"]*"`, 'g');
            const matches = content.match(regex);
            
            if (matches) {
                matches.forEach(match => {
                    console.log(`Fixing: ${match} -> "${correct}"`);
                    content = content.replace(match, `"${correct}"`);
                });
            }
        }
    });

    // Kiểm tra tính hợp lệ của JSON sau khi sửa
    try {
        JSON.parse(content);
        console.log('✅ JSON hợp lệ.');
    } catch (e) {
        console.warn('⚠️ Cảnh báo: JSON sau khi sửa có thể không hợp lệ:', e.message);
    }

    // Ghi file với mã hóa UTF-8
    fs.writeFileSync(FILE_PATH, content, 'utf8');
    console.log('💾 Đã lưu file thành công tại:', FILE_PATH);

} catch (err) {
    console.error('❌ Lỗi khi xử lý file:', err.message);
}
