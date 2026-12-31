---
summary: "Hộp tìm kiếm trong một hộp thoại. Khi bạn gõ, hộp tìm trang hoặc hành động, và bạn có thể chạy chúng bằng bàn phím."
keyboard:
  - "Mở hoặc đóng palette bằng phím tắt (`hotkey`)."
  - "Nhấn mũi tên lên hoặc xuống để di chuyển kết quả đang chọn. Danh sách quay vòng ở hai đầu."
  - "Nhấn Home hoặc End để chọn kết quả đầu tiên hoặc cuối cùng."
  - "Nhấn Enter để chạy kết quả đang chọn. Palette phát `select`, đóng lại, và chuyển đến `href` của kết quả."
  - "Nhấn Escape để đóng palette và trả focus về chỗ cũ."
reduced:
  - "Palette hiện ngay lập tức."
---
# Command palette

Command palette là một hộp thoại chỉ có một ô tìm kiếm. Bạn gõ đến đâu, danh sách trang và hành động thu hẹp đến đó, sau đó dùng phím mũi tên để di chuyển trong danh sách và nhấn Enter để chạy kết quả đang chọn.

- `items` là các object `{ id, label, group?, hint?, icon?, href?, keywords? }`. Kết quả có `group` sẽ nằm dưới tên nhóm đó. Các nhóm được sắp theo thứ tự chúng xuất hiện lần đầu. Kết quả có `href` cũng được mở như một liên kết khi được chọn. Mọi kết quả được chọn đều phát `select` kèm item. Khi bật tùy chọn plugin `router`, kết quả có `href` là một đường dẫn của ứng dụng này sẽ là một router link. Các phím được gõ trong lúc bộ gõ đang soạn chữ được để cho bộ gõ xử lý. `href` có thể chạy mã (`javascript:`, `vbscript:`, `data:`) thì không được mở.
- Tìm kiếm không phân biệt chữ hoa, chữ thường và dấu. Chữ `đ` được coi là `d`, nên gõ `dao` sẽ tìm ra "Đào tạo". Mọi từ bạn gõ đều phải khớp. Thứ tự ưu tiên như sau: nhãn bắt đầu bằng từ đó trước, rồi đến từ nằm giữa nhãn, rồi đến bất kỳ vị trí nào trong nhãn, và cuối cùng là từ khóa.
- `hotkey` (mặc định là `mod+k`, tức Ctrl hoặc Cmd cộng K) mở và đóng palette từ bất kỳ đâu trên trang. Nếu để chuỗi rỗng, phím tắt sẽ bị tắt. Khi đó, trang mở palette bằng `modelValue` (trong Vue) hoặc prop `open`, kết hợp với một nút. Phím tắt không có phím bổ trợ sẽ bị bỏ qua khi người dùng đang gõ trong một ô nhập.
- Đây là một `<dialog>` gốc, được mở bằng `showModal()`. Trang phía sau bị vô hiệu hóa và không cuộn được. Ô tìm kiếm nhận focus khi palette mở. Escape và thao tác nhấn vào vùng tối đều đóng palette và trả focus về phần tử đang giữ focus trước đó. Khi palette được mở bên trên một modal, Escape chỉ đóng palette.
- Ô tìm kiếm có role `combobox`. Danh sách có role `listbox`. `aria-activedescendant` chỉ ra kết quả đang được chọn, nên focus không bao giờ rời khỏi ô tìm kiếm. Khi danh sách cuộn, kết quả đang chọn luôn được giữ trong tầm nhìn.
- Khi không có kết quả nào, palette hiển thị "No results" thay cho danh sách.
- `modelValue` (dùng với Vue `v-model`, hoặc `open` trong Blade) cho biết palette có đang mở hay không.

## Lớp expressive

Với `data-motion="expressive"`, hộp thoại phóng to từ 98% lên 100% và hiện dần trong 150ms.
