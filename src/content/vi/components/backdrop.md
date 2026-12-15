---
summary: "Hoạ tiết trang trí nằm sau một khu vực: lưới đường kẻ, lưới chấm hoặc màu aurora mềm. Có thể làm mờ dần ở các mép."
keyboard: []
reduced:
  - "Tia sáng đứng yên."
  - "Các đốm màu đứng yên."
---
# Backdrop

Lấy cảm hứng từ Lucian UX/UI Prompt #226 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#226

Dùng backdrop làm nền cho hero hoặc một khu vực trên trang. Backdrop chiếm toàn bộ phần tử cha và nằm sau nội dung (`-z-10`). Nó không nhận thao tác chuột, và trình đọc màn hình bỏ qua nó (`aria-hidden="true"`). Phần tử cha phải có `relative isolate`:

```vue
<section class="relative isolate overflow-hidden px-6 py-24">
  <i-backdrop variant="grid" fade="radial" />
  <h1>...</h1>
</section>
```

- `variant`: `grid` vẽ các đường kẻ mỏng cách nhau 48px. `dots` vẽ một chấm cách nhau 20px. `aurora` vẽ ba đốm màu mờ. Giá trị không hợp lệ sẽ dùng `grid`.
- `fade`: `radial` làm hoạ tiết mờ dần về phía các mép. `bottom` làm mờ dần về phía mép dưới. `none` giữ hoạ tiết ở độ đậm đầy đủ. Giá trị không hợp lệ sẽ dùng `radial`.
- `color`: `neutral` dùng màu viền, `primary` dùng màu thương hiệu. Giá trị không hợp lệ sẽ dùng `neutral`.

Ở trạng thái yên tĩnh, backdrop chỉ là hoạ tiết đứng yên. Hoạ tiết chỉ được vẽ bằng CSS, không có script, canvas hay ảnh.

## Hiệu ứng expressive

Khi bật `data-motion="expressive"`, hai tia sáng chạy dọc theo các đường lưới trong 6 giây và lặp lại mãi (chỉ với `grid`). Các đốm aurora trôi, phình to rồi thu lại trong 18 giây, cứ thế lặp lại. Cả hai vòng lặp này chỉ là hiệu ứng nền. Chúng không bao giờ bắt đầu khi người dùng bật giảm chuyển động.
