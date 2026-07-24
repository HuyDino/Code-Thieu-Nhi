const fs = require('fs');

function main() {
    const input = fs.readFileSync("bai4.txt", 'utf-8').trim().split(/\s+/);
    if (!input || input.length < 2) return;

    let N = parseInt(input[0]); // Số loại kẹo
    let K = parseInt(input[1]); // sức chịu đứng tối đa của túi

    // Mảng lưu độ ngọt lớn nhất với từng sức chứa từ 0 đến K
    let bangLuu = new Array(K + 1).fill(0);
    let idx = 2;

    for (let i = 0; i < N; i++) {
        let DoNang = parseInt(input[idx++]);
        let DoNgot = parseInt(input[idx++]);

        // Cập nhật bảng lưu ngược từ K về DoNang
        for (let sucChua = K; sucChua >= DoNang; sucChua--) {
            let NgotNeuLayKeo = bangLuu[sucChua - DoNang] + DoNgot;
            let NgotKhongLayKeo = bangLuu[sucChua];

            if (NgotNeuLayKeo > NgotKhongLayKeo) {
                bangLuu[sucChua] = NgotNeuLayKeo;
            }
        }
    }

    console.log(bangLuu[K]);
}

main();