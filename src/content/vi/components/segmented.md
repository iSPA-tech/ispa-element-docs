---
summary: "Chuyển đổi giữa hai đến năm lựa chọn. Một chỉ báo trượt đến lựa chọn đang được chọn."
keyboard:
  - "chọn và focus lựa chọn kế tiếp; quay vòng khi tới cuối"
  - "chọn và focus lựa chọn trước đó; quay vòng khi tới đầu"
  - "chọn và focus lựa chọn đầu tiên"
  - "chọn và focus lựa chọn cuối cùng"
  - "chọn lựa chọn đang được focus"
  - "vào nhóm tại lựa chọn đang chọn, rồi rời khỏi nhóm"
reduced:
  - "chỉ báo đặt ngay lên lựa chọn đang chọn"
  - "đổi màu ngay lập tức"
---
# Segmented

Dùng khi người dùng chọn một trong vài phương án và tất cả đều nên hiển thị sẵn. Nếu có hơn năm lựa chọn, hoặc nội dung mỗi lựa chọn dài, hãy dùng select hoặc danh sách radio.

## Lựa chọn

```ts
{ label: string; value: string | number; disabled?: boolean }
```

Có từ hai đến năm lựa chọn. Bản development sẽ cảnh báo nếu số lượng nằm ngoài khoảng này. Nhãn không xuống dòng. Nếu cả nhóm rộng hơn khung chứa, nhóm sẽ cuộn ngang ngay trong chính nó, nên trang không bao giờ bị tràn; phía bị cắt mờ dần và lựa chọn đang chọn được cuộn vào tầm nhìn.

## Kích thước

`size` là `xs`, `sm`, `base` (mặc định), `md` hoặc `lg`: 24, 28, 32, 36 và 40px, bằng chiều cao của các control khác. Chiều cao gồm padding của track (2px ở `xs` và `sm`, 4px ở các cỡ còn lại) cộng với lựa chọn. Cỡ không xác định được coi là `base`.

## Giá trị

`v-model` giữ `value` của lựa chọn đang được chọn. Khi người dùng chọn, component phát `update:modelValue` rồi đến `change`, cả hai đều kèm giá trị. Các giá trị được so sánh dưới dạng văn bản, nên option `2` và model `'2'` khớp nhau (giá trị lấy từ thanh địa chỉ hoặc từ markup là văn bản), còn event mang giá trị của chính option. Chọn lại lựa chọn đang được chọn thì không phát gì. Nếu giá trị không khớp với lựa chọn nào, chỉ báo không hiện, và lựa chọn bật đầu tiên sẽ nhận điểm dừng Tab.

## Bàn phím

Cả nhóm chỉ là một điểm dừng Tab: Tab đưa focus đến lựa chọn đang chọn. Phím mũi tên vừa đổi lựa chọn vừa đổi focus, và quay vòng khi tới cuối. Home và End đưa focus đến đầu và cuối. Lựa chọn bị vô hiệu hóa được bỏ qua. Chúng vẫn hiển thị và được đánh dấu `aria-disabled`.

## Chỉ báo

Vị trí chỉ báo được đo chứ không tính sẵn. Component lấy độ lệch và chiều rộng thực của lựa chọn đang chọn, nên nhãn dài hay ngắn đều dùng được. Khi nhóm đổi kích thước (ví dụ bản dịch dài hơn, font tải chậm, hoặc khung chứa hẹp lại), chỉ báo được đo lại. Lần đặt đầu tiên không có hiệu ứng chuyển.

Khi chuyển lựa chọn, chỉ `translate` và `scale` có hiệu ứng. Chỉ báo nhận ngay chiều rộng mới, được co về chiều rộng cũ tính từ cạnh trái, rồi `scale` chạy về 1 (hàm `moveIndicator` trong core). Khi đứng yên, `scale` bằng 1.

Đường cong chuyển động là token `--ease-selection`: kiểu standard trong preset êm, kiểu spring trong preset expressive.

## Đặt tên

Đặt tên cho nhóm bằng `ariaLabel`. Nếu trên trang đã có tiêu đề hiển thị mô tả nhóm, hãy dùng `aria-labelledby` để trỏ tới tiêu đề đó.

## Flutter

`ISegmented(block: true)` chiếm hết chiều rộng của phần tử cha, và các lựa chọn được chia phần bằng nhau; khi một nhãn không đủ chỗ, hàng sẽ cuộn. Mỗi lựa chọn nhận một `icon` đứng trước nhãn.

## Lớp expressive

Không thay đổi gì. Chỉ báo vốn đã trượt, và `ease-selection` thành `ease-spring` khi có `data-motion="expressive"`.
