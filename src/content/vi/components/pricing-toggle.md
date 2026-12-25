---
summary: "Bộ chọn gói có công tắc thanh toán theo tháng hoặc theo năm. Giá cuộn như đồng hồ odometer, kèm danh sách tính năng của gói đang chọn."
keyboard:
  - "Trong công tắc chu kỳ thanh toán hoặc danh sách gói: chọn và chuyển focus đến tùy chọn kế tiếp."
  - "Trong công tắc chu kỳ thanh toán hoặc danh sách gói: chọn và chuyển focus đến tùy chọn trước đó."
  - "Tab: chuyển từ công tắc chu kỳ thanh toán sang gói đang chọn, rồi đến nút hành động."
reduced:
  - "đặt ngay lên gói đang chọn"
  - "hiển thị ngay các chữ số cuối"
  - "không chuyển động"
  - "hiện ngay lập tức"
---
# Pricing toggle

Đây là component expressive đầu tiên, lấy cảm hứng từ Lucian UX/UI Prompt #056 (MIT). Component dành cho các trang của site. Hãy dùng nó với `data-motion="expressive"`.

## Các gói

`plans` là một danh sách các object:

| Trường | Ý nghĩa |
|---|---|
| `name` | Tên gói |
| `hint` | Một dòng nằm dưới tên (tùy chọn) |
| `monthly` | Giá mỗi tháng khi thanh toán theo tháng |
| `yearly` | Giá mỗi tháng khi thanh toán theo năm. Dòng dưới giá hiện bằng mười hai lần giá trị này |
| `features` | Danh sách các văn bản ngắn (tùy chọn) |
| `recommended` | Đặt `true` để hiện thẻ "Recommended" cạnh tên (tùy chọn) |

`plan` là chỉ số của gói đang chọn. `cycle` là `monthly` hoặc `yearly`. Giá được định dạng theo `currency` (ISO 4217) của locale đang dùng, không có số thập phân. `yearlyNote` là một thẻ ngắn cạnh công tắc thanh toán, ví dụ "2 months free". Nếu để trống, thẻ này bị ẩn. `name` là tên của các radio button chọn gói trong một form. Nếu để trống, component tự sinh tên.

## Hành vi

- Bạn có thể bind `plan` và `cycle` (`v-model:plan`, `v-model:cycle`) hoặc để nguyên: khi đó component tự giữ lựa chọn.
- Công tắc thanh toán là một `segmented`. Các gói là radio button gốc, nên phím mũi tên và form vẫn hoạt động mà không cần script.
- Thẻ gói hiện lựa chọn bằng một vòng viền ngay lập tức. Một vùng tô sáng mềm trượt đến thẻ đang chọn. Vùng này lấy ngay chiều cao của thẻ mới, rồi chạy hiệu ứng chuyển bằng `scale` từ cạnh trên. Vì vậy chỉ `translate` và `scale` được chuyển động.
- Ở chế độ odometer, giá là `count`. Khi đổi chu kỳ, chỉ những chữ số thay đổi mới cuộn.
- Thẻ cạnh công tắc lắc một lần khi người dùng chọn thanh toán theo năm.
- Mỗi gói có danh sách tính năng riêng, và chỉ danh sách của gói đang chọn được hiện. Các dòng lần lượt xuất hiện khi gói thay đổi, chứ không phải khi trang tải.
- Slot `action` nằm dưới các tính năng. Trong Vue, slot nhận `plan` (object của gói đang chọn), `index` và `cycle`. Trong Blade, slot nằm bên trong component Alpine, nên có thể đọc `selected`, `plan`, `cycle` và `yearly`.

## Sự kiện

`update:plan` và `update:cycle` mang giá trị mới. `change` mang `{ plan, cycle }` sau khi một trong hai thay đổi. Trong Alpine, `change` được phát với cùng dữ liệu đó, và `x-model` trên thẻ sẽ bind với chỉ số của gói.

## Khả năng truy cập

Các danh sách tính năng nằm trong một vùng live ở chế độ polite, nên khi đổi gói, trình đọc màn hình sẽ thông báo. Mỗi giá được đọc như một giá trị cuối cùng đã định dạng, không đọc từng cột chữ số. Vùng tô sáng chỉ để trang trí và được ẩn với trình đọc màn hình.

## Giảm chuyển động

Không có gì trượt, cuộn hay lắc. Mọi phần hiện ngay trạng thái cuối cùng.
