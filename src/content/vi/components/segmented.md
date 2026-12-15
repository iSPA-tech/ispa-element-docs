---
summary: "Chuyển đổi giữa hai đến năm lựa chọn, với một chỉ báo trượt đến lựa chọn đang chọn."
keyboard:
  - "chọn và focus lựa chọn kế tiếp, quay vòng ở hai đầu"
  - "chọn và focus lựa chọn trước đó, quay vòng ở hai đầu"
  - "chọn và focus lựa chọn đầu tiên"
  - "chọn và focus lựa chọn cuối cùng"
  - "chọn lựa chọn đang được focus"
  - "vào nhóm tại lựa chọn đang chọn, rồi rời khỏi nhóm"
reduced:
  - "đặt ngay lên lựa chọn đang chọn"
  - "đổi ngay lập tức"
---
# Segmented

Chọn một trong vài lựa chọn đều hiển thị sẵn. Nếu có hơn năm lựa chọn, hoặc lựa chọn có văn bản dài, hãy dùng select hoặc danh sách radio.

## Lựa chọn

```ts
{ label: string; value: string | number; disabled?: boolean }
```

Từ hai đến năm lựa chọn; bản build development sẽ cảnh báo nếu nằm ngoài khoảng này. Nhãn không xuống dòng. Khi nhóm rộng hơn khung chứa, nhóm sẽ cuộn ngang bên trong chính nó, nên trang không bao giờ bị tràn.

## Giá trị

`v-model` giữ `value` của lựa chọn đang chọn. Khi chọn, component phát `update:modelValue` rồi đến `change`, cả hai đều kèm giá trị. Chọn lại lựa chọn đang được chọn thì không phát gì. Giá trị không khớp lựa chọn nào thì không hiển thị chỉ báo, và lựa chọn đầu tiên đang bật sẽ giữ điểm dừng Tab.

## Bàn phím

Nhóm là một điểm dừng Tab: Tab dừng ở lựa chọn đang chọn. Các phím mũi tên di chuyển lựa chọn và focus cùng nhau và quay vòng; Home và End đi đến hai đầu. Các lựa chọn bị vô hiệu hóa được bỏ qua; chúng vẫn hiển thị và được đánh dấu `aria-disabled`.

## Chỉ báo

Chỉ báo được đo chứ không tính toán: nó lấy độ lệch và chiều rộng của lựa chọn đang chọn, nên nhãn có độ dài bất kỳ đều dùng được. Nó được đo lại khi nhóm đổi kích thước (bản dịch dài hơn, font tải muộn, khung chứa hẹp hơn). Lần đặt đầu tiên không có hiệu ứng chuyển.

Khi di chuyển, chỉ `translate` và `scale` được tạo hiệu ứng: chỉ báo nhận chiều rộng mới ngay lập tức, được co lại về chiều rộng cũ từ cạnh trái của nó, rồi scale chạy về 1 (`moveIndicator` trong core). Khi đứng yên, scale là 1.

Đường cong là token `--ease-selection`: standard trong preset êm, spring trong preset expressive.

## Đặt tên

Hãy đặt tên cho nhóm bằng `ariaLabel`, hoặc `aria-labelledby` khi có một tiêu đề hiển thị đặt tên cho nhóm.

## Expressive

Không thay đổi: chỉ báo vốn đã trượt, và `ease-selection` trở thành `ease-spring` khi dùng `data-motion="expressive"`.
