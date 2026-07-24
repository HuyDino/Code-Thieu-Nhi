const fs = require('fs');

function main() {
    const input = fs.readFileSync('bai3.txt', 'utf-8').trim().split(/\s+/);
    if (!input || input.length < 3) return;

    let M = parseInt(input[0]); // M là số hàng 
    let N = parseInt(input[1]); // N là số cột 

    let BanDo = [];
    let xuatphat = null;
    let dichden = null;

    let idx = 2;
    for (let r = 0; r < M; r++) {
        let hang = input[idx++];
        BanDo.push(hang);
        for (let c = 0; c < N; c++) {
            if (hang[c] === 'T') xuatphat = [r, c]; // Vị trí thỏ mèo
            if (hang[c] === 'H') dichden = [r, c]; // nhà nấm
        }
    }



    // Hàng đợi lưu thông tin (hàng, cột, số bước)
    let hangDoi = [[xuatphat[0], xuatphat[1], 0]];

    // mảng đánh dấu ô nào đã đi qua (Sửa lại kích thước M hàng x N cột)
    let DaDi = Array.from({ length: M }, () => Array(N).fill(false));
    DaDi[xuatphat[0]][xuatphat[1]] = true; // Đánh dấu ô xuất phát đã đi qua

    // 4 hướng di chuyển: lên, xuống, trái, phải
    let huongR = [-1, 1, 0, 0];
    let huongC = [0, 0, -1, 1]; // Sửa lại hướng trái/phải [-1, 1] thay vì [1, 1]

    while (hangDoi.length > 0) {
        // lấy ô đầu tiên trong hàng đợi ra đi thử
        let [r, c, soBuoc] = hangDoi.shift();

        // nếu đã tới được nhà nấm
        if (r === dichden[0] && c === dichden[1]) {
            console.log(soBuoc);
            return;
        }

        // thử đi sang 4 ô kề trên
        for (let i = 0; i < 4; i++) {
            let rMoi = r + huongR[i];
            let cMoi = c + huongC[i];

            if (rMoi >= 0 && rMoi < M && cMoi >= 0 && cMoi < N) {
                // nếu ô mới không phải hàng rào đá ('#') và chưa đi qua
                if (BanDo[rMoi][cMoi] !== '#' && !DaDi[rMoi][cMoi]) {
                    DaDi[rMoi][cMoi] = true;
                    hangDoi.push([rMoi, cMoi, soBuoc + 1]);
                }
            }
        }
    }

    // Không tìm thấy đường đi (Đưa ra ngoài vòng lặp while)
    console.log(-1);
}

main();
