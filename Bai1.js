const fs = require('fs');

function main() {
    // Đọc toàn bộ dữ liệu đầu vào
    const input = fs.readFileSync('bai1.txt', 'utf-8').trim().split(/\s+/);
    if (!input || input.length < 3) return;

    let M = parseInt(input[0], 10); // Số lượng nến
    let K = parseInt(input[1], 10); // Số hàm hash
    let Q = parseInt(input[2], 10); // Số câu lệnh

    // Dải nến ban đầu: 0 là tắt, 1 là sáng
    let nen = new Array(M).fill(0);
    let idx = 3;


    for (let i = 0; i < Q; i++) {
        let loai = input[idx++]; // "ADD" hoặc "CHECK"
        let ten = input[idx++];  // Tên bạn nhỏ

        // Tính tổng mã ASCII của tên
        let tongASCII = 0;
        for (let j = 0; j < ten.length; j++) {
            tongASCII += ten.charCodeAt(j);
        }

        if (loai === "ADD") {
            // Thêm bạn nhỏ -> Bật sáng K ngọn nến
            for (let k = 1; k <= K; k++) {
                let vitri = (tongASCII * k + 7) % M;
                nen[vitri] = 1;
            }
        } else if (loai === "CHECK") {
            // Kiểm tra bạn nhỏ
            let tatCaDeuSang = true;
            for (let k = 1; k <= K; k++) {
                let vitri = (tongASCII * k + 7) % M;
                if (nen[vitri] === 0) {
                    tatCaDeuSang = false; // Phát hiện có nến chưa sáng
                }
            }

            if (tatCaDeuSang) {
                console.log("CO THE DA DANG KY");
            } else {
                console.log("CHAC CHAN CHUA");
            }
        }
    }

}

main();