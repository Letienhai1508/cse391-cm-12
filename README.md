# CSE391 - Phiếu 12

Họ tên: Lê Tiến Hải  
MSSV: 2251061767

## CampusMart — React CRUD hai thực thể

Project Vite React kế thừa Phiếu 11 và hoàn thiện CRUD cho Products cùng Categories:

- Create và Update sản phẩm dùng chung `ProductForm`
- Nút `Sua` nạp dữ liệu vào form; nút `Huy` trở về chế độ Create
- Update bằng `map`, Delete bằng `filter`, Create bằng spread
- Xóa sản phẩm có hộp thoại xác nhận
- Categories được quản lý bằng state tại `App`
- Thêm danh mục mới và đồng bộ sang bộ lọc cùng form sản phẩm
- Chặn xóa danh mục còn sản phẩm bằng thông báo chính xác
- Cho phép xác nhận và xóa danh mục rỗng
- Không sử dụng `push` hoặc `splice` trên state

Kịch bản chuẩn của Phiếu 12:

1. Xóa `MN-02`: 7 sản phẩm, tổng `32880000`
2. Sửa số lượng `KB-01` từ 3 thành 4: tổng `34770000`
3. Thêm danh mục `Phu kien`: cả hai select có 4 danh mục
4. Xóa `Chuot`: bị chặn vì còn sản phẩm
5. Xóa `Phu kien`: thành công vì danh mục rỗng

## Chạy project

```bash
npm install
npm run dev
```

Nếu PowerShell chặn `npm.ps1`, dùng `npm.cmd run dev`.

`node_modules` và `dist` đã được loại khỏi Git bằng `.gitignore`.
