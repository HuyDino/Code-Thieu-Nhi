const fs = require('fs');

function main() {
    const input = fs.readFileSync('bai5.txt', 'utf-8').trim().split(/\s+/);
    if (!input || input.length < 2) return;

    let N = parseInt(input[0]); // Số nhà
    let E = parseInt(input[1]); // Số con đường

    let danhsachduong = [];
    let idx = 2;
    for (let i = 0; i < E; i++) {
        let u = parseInt(input[idx++]);
        let v = parseInt(input[idx++]);
        let dodai = parseInt(input[idx++]);
        danhsachduong.push({ u: u, v: v, dodai: dodai });
    }
    // Sắp xếp các con đường từ ngắn nhất đến dài nhất[cite: 1]
    danhsachduong.sort((duongA, duongB) => duongA.dodai - duongB.dodai);

    // Mảng quản lý xem các nhà đã được nối với nhau chưa
    let nhomcuanha = Array.from({ length: N + 1 }, (_, i) => i);

    // Hàm tìm nhóm trưởng của một nhà 
    function timNhomTruong(nha) {
        if (nhomcuanha[nha] === nha) return nha;
        return (nhomcuanha[nha] = timNhomTruong(nhomcuanha[nha]));
    }
    let tongdodai = 0;
    let soduongdachon = 0;
    for (let duong of danhsachduong) {
        let nhomU = timNhomTruong(duong.u);
        let nhomV = timNhomTruong(duong.v);
        // Nếu 2 nhà chưa nằm chung một nhóm (chưa có đường nối)
        if (nhomU !== nhomV) {
            nhomcuanha[nhomU] = nhomV;
            tongdodai += duong.dodai;
            soduongdachon++;
            // Nếu nối đủ N - 1 con đường là xong
            if (soduongdachon === N - 1) break;
        }
    }
    if (soduongdachon === N - 1) {
        console.log(tongdodai);
    } else {
        console.log(-1); // Không thể kết nối toàn bộ làng
    }
}
main();