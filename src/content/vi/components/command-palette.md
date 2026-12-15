---
summary: "Hộp tìm kiếm trong một hộp thoại, tìm trang hoặc hành động khi bạn gõ và chạy chúng bằng bàn phím."
keyboard:
  - "mở hoặc đóng palette (`hotkey`)"
  - "di chuyển kết quả đang chọn, quay vòng ở hai đầu"
  - "về kết quả đầu hoặc cuối"
  - "chạy kết quả đang chọn: phát `select`, đóng palette và chuyển đến `href` của nó"
  - "đóng palette và trả focus về chỗ cũ"
reduced:
  - "xuất hiện ngay lập tức"
---
# Command palette

Một hộp thoại chỉ có một ô tìm kiếm. Khi bạn gõ, danh sách trang và hành động được thu hẹp dần; phím mũi tên di chuyển trong danh sách và Enter chạy kết quả đang chọn.

- `items` là các đối tượng `{ id, label, group?, hint?, icon?, href?, keywords? }`. Kết quả có `group` được xếp dưới tên nhóm đó, các nhóm theo thứ tự xuất hiện đầu tiên. Kết quả có `href` còn được mở như một liên kết khi được chọn; mọi kết quả được chọn đều phát `select` kèm item.
- Tìm kiếm không phân biệt hoa thường và dấu, đồng thời coi `đ` là `d`, nên `dao` tìm ra "Đào tạo". Mỗi từ bạn gõ đều phải khớp. Thứ tự ưu tiên: nhãn bắt đầu bằng từ đó, rồi từ nằm giữa nhãn, rồi bất kỳ vị trí nào trong nhãn, cuối cùng là từ khóa.
- `hotkey` (mặc định `mod+k`: Ctrl hoặc Cmd cộng K) mở và đóng palette từ bất kỳ đâu trên trang. Chuỗi rỗng tắt phím tắt, khi đó trang mở palette bằng `modelValue` (Vue) hoặc prop `open` cùng một nút. Phím tắt không có phím bổ trợ sẽ bị bỏ qua khi người dùng đang gõ trong một ô nhập.
- Đây là một `<dialog>` gốc được mở bằng `showModal()`: trang phía sau bị vô hiệu hóa và không cuộn được. Ô tìm kiếm nhận focus khi mở. Escape đóng palette và trả focus về phần tử đã giữ focus trước đó.
- Ô tìm kiếm là một `combobox`; danh sách là một `listbox`, và `aria-activedescendant` chỉ ra kết quả đang chọn, nên focus không bao giờ rời khỏi ô tìm kiếm.
- Khi không có kết quả, palette hiển thị "No results" thay cho danh sách.
- `modelValue` (Vue `v-model`, Blade `open`) cho biết palette có đang mở hay không.

## Expressive

Với `data-motion="expressive"`, hộp thoại phóng từ 98% lên 100% và hiện dần trong 150ms.
