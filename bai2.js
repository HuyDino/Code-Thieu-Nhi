const fs = require('fs');
function main() {
    const input = fs.readFileSync('bai2.txt', 'utf-8').trim().split(/\s+/);
    if (!input || input.length < 1) return;
    let N = parseInt(input[0]); // Số  lần quay

    //4 biến đếm quà ban đầu bằng 0 
    let hatde = 0;
    let tao = 0;
    let keomat = 0;
    let hopqua = 0;

    //Duyệt qua từng con số quay được
    for (let i = 1; i <= N; i++) {
        let so = parseInt(input[i]);
        if (so <= 40) {
            hatde++; // Từ 1 đến 40 
        } else if (so <= 70) {
            tao++;// từ 41 đến 70
        } else if (so <= 90) {
            keomat++;// từ 71 đến 90
        } else {
            hopqua++ // từ 91 dến 100
        }
    }
    //in kết quả ra màn hình
    console.log("Hat de: " + hatde);
    console.log("Tao: " + tao);
    console.log("Keo mat: " + keomat);
    console.log("Hop qua: " + hopqua);
}
main();