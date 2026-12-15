---
summary: "Bộ chọn gói với công tắc thanh toán theo tháng hoặc theo năm, giá cuộn như đồng hồ odometer và danh sách tính năng của gói đang chọn."
keyboard:
  - "trong công tắc chu kỳ thanh toán hoặc danh sách gói, chọn và chuyển focus đến tùy chọn kế tiếp"
  - "trong công tắc chu kỳ thanh toán hoặc danh sách gói, chọn và chuyển focus đến tùy chọn trước đó"
  - "chuyển từ công tắc chu kỳ thanh toán đến gói đang chọn, rồi đến nút hành động"
reduced:
  - "đặt ngay lên gói đang chọn"
  - "hiển thị ngay các chữ số cuối"
  - "không chuyển động"
  - "hiện ngay lập tức"
---
# Pricing toggle

Component expressive đầu tiên, lấy cảm hứng từ Lucian UX/UI Prompt #056 (MIT). Nó được làm cho các trang site: hãy dùng
với `data-motion="expressive"`.

## Các gói

`plans` là một danh sách các đối tượng:

| Trường | Ý nghĩa |
|---|---|
| `name` | Tên gói |
| `hint` | Một dòng dưới tên (tùy chọn) |
| `monthly` | Giá mỗi tháng khi thanh toán theo tháng |
| `yearly` | Giá mỗi tháng khi thanh toán theo năm; dòng dưới giá hiển thị mười hai lần giá trị này |
| `features` | Danh sách các văn bản ngắn (tùy chọn) |
| `recommended` | `true` hiển thị thẻ "Recommended" bên cạnh tên (tùy chọn) |

`plan` là chỉ số của gói đang chọn, `cycle` là `monthly` hoặc `yearly`. Giá được định dạng theo `currency`
(ISO 4217) cho locale đang dùng, không có số thập phân. `yearlyNote` là một thẻ ngắn bên cạnh công tắc thanh toán, ví dụ
"2 months free"; để trống thì ẩn. `name` là tên của các radio button chọn gói trong một form; để trống thì dùng tên được sinh tự động.

## Hành vi

- Công tắc thanh toán là một `segmented`. Các gói là radio button gốc, nên phím mũi tên và form hoạt động mà không cần
  script.
- Thẻ gói hiển thị lựa chọn bằng một vòng viền ngay lập tức. Một vùng tô sáng mềm trượt đến thẻ được chọn. Vùng này lấy ngay chiều cao của thẻ mới và chạy hiệu ứng chuyển bằng `scale` từ cạnh trên của nó, nên chỉ `translate` và `scale` được chuyển động.
- Giá là `count` ở chế độ odometer: khi chuyển đổi, chỉ những chữ số thay đổi mới cuộn.
- Thẻ bên cạnh công tắc lắc một lần khi chọn thanh toán theo năm.
- Mỗi gói có danh sách tính năng riêng; chỉ danh sách của gói đang chọn được hiển thị. Các dòng lần lượt xuất hiện khi
  gói thay đổi, không phải khi trang tải.
- Slot `action` nằm dưới các tính năng. Trong Vue, nó nhận `plan` (đối tượng gói đang chọn), `index` và
  `cycle`. Trong Blade, nó nằm bên trong component Alpine, nên có thể đọc `selected`, `plan`, `cycle` và `yearly`.

## Sự kiện

`update:plan` và `update:cycle` mang giá trị mới. `change` mang `{ plan, cycle }` sau khi một trong hai thay đổi.
Trong Alpine, `change` được phát đi với cùng detail, và `x-model` trên thẻ bind với chỉ số gói.

## Khả năng truy cập

Các danh sách tính năng nằm trong một vùng live ở chế độ polite, nên việc đổi gói được thông báo. Mỗi giá được đọc như giá trị
cuối cùng đã định dạng, không bao giờ đọc như các cột chữ số. Vùng tô sáng chỉ để trang trí và được ẩn khỏi công nghệ hỗ trợ.

## Giảm chuyển động

Không có gì trượt, cuộn hay lắc: mọi phần đều hiển thị ngay trạng thái cuối cùng.
