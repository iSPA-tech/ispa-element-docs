---
summary: "Ô nhập số có giới hạn, bước nhảy, số thập phân cố định và formatter cho đơn vị hoặc phân nhóm chữ số."
keyboard:
  - "tăng hoặc giảm một bước, trong khoảng min và max"
  - "mười bước"
  - "giới hạn và làm tròn văn bản đã gõ, rồi phát pressEnter"
reduced:
  - "chuyển trạng thái ngay lập tức"
  - "hiện ngay lập tức"
---
# Input number

Ô nhập cho một số. `v-model` giữ một số, hoặc `null` khi ô rỗng.

## Gõ

- Văn bản được giữ nguyên như đã gõ. Mọi văn bản là một số nằm trong `min` và `max` đều được báo ngay
  (`update:modelValue`, rồi `change`, cả hai đều kèm số đó), giống ant-design-vue.
- Rời khỏi ô, hoặc nhấn Enter, sẽ chốt giá trị: số được giới hạn trong `min` và `max` và làm tròn theo `precision`,
  còn văn bản không phải số sẽ quay về giá trị trước đó.
- Dấu thập phân là dấu chấm.

## Bước nhảy

Mũi tên lên và xuống tăng giảm theo `step`; kèm Shift thì theo mười bước. Hai nút xuất hiện khi hover và focus và làm
điều tương tự cho con trỏ chuột; chúng không nằm trong thứ tự Tab. Mỗi bước giữ số thập phân của `step` và không bao giờ hiển thị sai số nhị phân
(0.1 + 0.2 là 0.3). Từ ô rỗng, bước đầu tiên rơi vào `min`, hoặc cách số không một bước nếu không có giá trị tối thiểu.

## Định dạng

`precision` cố định số chữ số thập phân được hiển thị. `formatter` chuyển giá trị thành văn bản hiển thị khi ô
không có focus (đơn vị, phân nhóm chữ số); `parser` chuyển văn bản đã gõ trở lại thành số. Nếu có formatter
mà không có parser, số thuần được chỉnh sửa và số đã định dạng quay lại khi rời ô.

## Trong biểu mẫu

Component báo thay đổi và blur cho form item thông qua tùy chọn plugin `formField`, giống như `i-input`.

## Kích thước

Thang kích thước của control: `xs` 24px, `sm` 28px, `base` 32px (mặc định), `md` 36px, `lg` 40px. Chiều rộng là 90px trừ khi một
class trên phần tử gốc đặt giá trị khác (`class="w-full"`).

## Thay thế ant-design-vue

`a-input-number`. Kích thước: `small` trở thành `xs`, `middle` trở thành `base`. `stringMode` không có tương đương.

## Chế độ expressive

Với `data-motion="expressive"`, viền focus mở rộng dần từ 0 trong `duration-fast` (150ms) thay vì xuất hiện ngay. Không có gì thay đổi nếu không bật công tắc này.
