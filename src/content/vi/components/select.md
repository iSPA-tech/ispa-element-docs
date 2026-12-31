---
summary: "Trường để chọn một hoặc nhiều tùy chọn từ danh sách. Hỗ trợ tìm kiếm, tag, nhóm tùy chọn và danh sách dài."
keyboard:
  - "mở danh sách; chuyển đến tùy chọn khả dụng kế tiếp hoặc trước đó"
  - "mở danh sách; chọn tùy chọn đang hoạt động. Enter không bao giờ submit form bao quanh trường"
  - "mở danh sách, khi không thể gõ vào trường"
  - "đóng danh sách, bỏ văn bản đã gõ và giữ nguyên giá trị"
  - "đóng danh sách và chuyển focus sang phần tử kế tiếp; ở chế độ tags, văn bản đã gõ trở thành một tag"
  - "nhảy nhanh trong danh sách"
  - "chế độ multiple và tags: xóa giá trị được chọn gần nhất khi chưa gõ chữ nào"
  - "chế độ một giá trị có allowClear: xóa giá trị khi danh sách đang đóng"
  - "khi không có tìm kiếm: nhảy đến tùy chọn bắt đầu bằng các chữ cái đã gõ"
reduced:
  - "danh sách xuất hiện ngay lập tức"
  - "mũi tên xoay ngay lập tức"
---
# Select

Cho người dùng chọn từ một danh sách. `v-model` giữ giá trị đã chọn. Với chế độ `multiple` và `tags`, giá trị là một mảng.

## Tùy chọn

- `options`: danh sách giá trị, danh sách object dạng `{ label, value, disabled }`, hoặc danh sách nhóm dạng `{ label, options: [...] }`. `fieldNames` đổi tên các trường đó, ví dụ `{ label: 'name', value: 'id', options: 'children', groupLabel: 'title' }`.
- Hoặc bạn đặt các phần tử `i-select-option` trong slot, có thể bọc trong `i-select-opt-group` hoặc không. Select đọc các phần tử này và tự vẽ hàng, nên `v-for` và `v-if` vẫn hoạt động như trên bất kỳ phần tử nào khác.
- Object của một tùy chọn còn có thể mang `description` (dòng thứ hai) và `avatar` (URL của ảnh, hoặc `''` để hiện chữ cái đầu của nhãn). Xem mục "Avatar và dòng mô tả" bên dưới.
- Các giá trị phải là duy nhất: select tìm tùy chọn theo giá trị của nó.
- Khi trang truyền danh sách mới trong lúc select đang mở, tùy chọn đang hoạt động vẫn giữ trạng thái đó nếu còn trong danh sách. Sau khi người dùng gõ nội dung mới, kết quả khớp đầu tiên trở thành tùy chọn hoạt động.
- Slot `option` vẽ một hàng từ các trường của tùy chọn. Giá trị đã chọn hiện nội dung hoặc nhãn riêng của tùy chọn đó.

## Avatar và dòng mô tả

Tùy chọn có `description` hoặc `avatar` được vẽ thành một hàng hai dòng, cao 48px. Hàng gồm một ảnh tròn 24px (khi `avatar` là `''`, ảnh là chữ cái đầu của hai từ đầu trong nhãn), nhãn, và dòng `description` màu nhạt bên dưới. Mọi hàng trong danh sách có cùng chiều cao, nên danh sách dài vẫn chỉ vẽ các hàng gần vị trí cuộn. Trong ô chọn, giá trị đã chọn chỉ hiện nhãn. Ở chế độ `multiple` và `tags`, tag có thêm ảnh 16px. Nếu bạn truyền slot `option`, slot đó vẽ cả hàng như trước.

Tùy chọn được đặt tên theo hai dòng của nó, nhãn rồi đến mô tả, nên `aria-activedescendant` đọc cả hai; ảnh chỉ để trang trí. Bộ lọc mặc định cũng khớp theo nhãn và mô tả của tùy chọn như vậy, nên gõ username là tìm được người. Với ô chọn người trong trang quản trị: nhãn là tên người, mô tả là username. `select` của Blade nhận các khóa này ở dạng tìm kiếm và dạng nhiều giá trị; thẻ `<select>` gốc mà nó vẽ khi không có `show-search`, `multiple` hay `mode="tags"` chỉ hiện nhãn.

## Tìm kiếm

`showSearch` cho phép người dùng gõ vào trường. Danh sách được lọc theo `optionFilterProp` (mặc định là `value` của tùy chọn; thường chọn `label`, còn `children` là văn bản của một `i-select-option`). `filterOption` nhận một hàm `(input, option)` để dùng quy tắc khác, hoặc `false` để không lọc: khi đó trang trả lời event `search` bằng các tùy chọn mới, cho việc tìm kiếm trên server. Chọn một tùy chọn hoặc đóng danh sách sẽ xóa văn bản đã gõ mà không phát `search`, nên trang đặt lại danh sách ở `dropdownVisibleChange` khi cần danh sách đầy đủ. Giá trị đã chọn giữ nhãn của tùy chọn khi câu trả lời tiếp theo không còn chứa nó.

### Tìm kiếm trên server

```vue
<script setup>
const answer = ref({ query: '', people: [] })
let latest = 0
async function search(query) {
  const request = ++latest
  loading.value = true
  try {
    const people = await api.people(query)
    if (request === latest) answer.value = { query, people }
  } catch {
    // The person has to hear of it, and nothing old may look like a result.
    if (request === latest) answer.value = { query, people: [] }
  } finally {
    if (request === latest) loading.value = false
  }
}
</script>

<i-select show-search :filter-option="false" :options="answer.people" :options-for="answer.query" :loading="loading" @search="search" />
```

`optionsFor` là văn bản mà `options` đang trả lời. Hãy giữ hai thứ trong cùng một giá trị để chúng thay đổi cùng lúc. Trong lúc người dùng đã gõ văn bản khác, các tùy chọn vẫn hiển thị nhưng bị vô hiệu hóa: Enter, phím mũi tên và cú bấm không lấy kết quả của lần tìm cũ làm kết quả của lần tìm mới, và Enter không gửi form. Khi `optionsFor` trùng với văn bản đã gõ, tùy chọn đầu tiên được chọn sẵn: sau mỗi câu trả lời, kể cả khi đó vẫn là mảng cũ, và ngay lập tức khi người dùng sửa lại lỗi gõ. Khoảng trắng quanh văn bản không được tính.

- Câu trả lời đến muộn, khoảng chờ trước khi gửi request và request bị hủy không cần xử lý thêm: các tùy chọn đang thuộc về một văn bản khác.
- Sau một request thất bại, hãy đặt danh sách rỗng cho văn bản đó và nói rõ trong `notFoundContent` là đã thất bại. Nếu giữ danh sách cũ và văn bản cũ, các tùy chọn vẫn bị vô hiệu hóa cho đến câu trả lời tiếp theo.
- Trang không tìm khi văn bản ngắn hơn một số ký tự cũng đặt danh sách rỗng cho văn bản đó, và ghi trong `notFoundContent` cần bao nhiêu ký tự. Nếu không, người dùng chỉ thấy các dòng bị vô hiệu hóa.
- Hàm `filterOption` nhận văn bản đã bỏ khoảng trắng ở hai đầu, và tùy chọn đúng như trang cung cấp.
- Sau khi chọn, và khi danh sách đóng, trường trống trở lại mà không tìm kiếm. Khi đó chọn được các tùy chọn của lần tìm cuối, và cả các tùy chọn của `''`.
- Giá trị đã chọn không bị ảnh hưởng, và ở chế độ `tags`, chính văn bản đó, hoặc tùy chọn đúng tên đó, luôn thêm được.

Khi không có `optionsFor`, select chỉ dựa vào những gì nó nhìn thấy. Sau khi người dùng gõ văn bản mới, không tùy chọn nào được chọn sẵn cho đến khi trang truyền mảng `options` mới, nên Enter không chọn gì, trừ văn bản đó ở chế độ `tags`; và khi `loading` là true mà danh sách vẫn như cũ thì các tùy chọn cũng bị vô hiệu hóa. Cách này không bao được trường hợp trang dựng mảng `options` mới ở mỗi lần render mà không đặt `loading` trong lúc chờ gửi request, câu trả lời đến muộn, hoặc request thất bại. Trong những trường hợp đó hãy truyền `optionsFor`. Trang dựng mảng ngay trong template, như `:options="rows.map(…)"`, cũng vậy: mỗi lần vẽ lại tạo ra một mảng mới từ các dòng cũ, trông giống một câu trả lời.

Khi `filterOption` là true hoặc là một hàm, select tự lọc và các quy tắc trên không áp dụng.

### Văn bản của bộ gõ

Bàn phím Telex tiếng Việt hoặc bàn phím pinyin có thể soạn một từ trước khi từ đó được chốt. Trong lúc đó, ở mọi package web, trường hiển thị văn bản và select lọc các tùy chọn của chính nó theo văn bản đó.

- `search` (`onSearch` trong React) không chạy theo từng bước. Nó mang văn bản ngay khi việc soạn kết thúc, hoặc khi văn bản giữ nguyên 400 ms giữa lúc đang soạn. Mỗi văn bản chỉ đến một lần. Trên Android, phần lớn bàn phím soạn mọi từ, kể cả tiếng Anh: người gõ `heron` rồi chờ sẽ nhận được kết quả.
- Sau khoảng dừng như vậy, câu trả lời được liệt kê, và có thể chọn bằng Enter khi việc soạn đã xong, hoặc bằng cú bấm.
- Những gì server tìm được cho văn bản trước đó không được lấy bằng Enter, kể cả khi câu trả lời đó đến trong lúc đang soạn.
- Phím thuộc về bộ gõ (Enter, Escape, các phím mũi tên) không chọn gì, không thêm tag và không đóng gì, còn ký tự phân tách chỉ kết thúc một tag khi việc soạn đã xong.
- Chữ cái được so sánh theo bản chất của chúng chứ không theo cách dấu được lưu: "Đặng" tìm được một tên có dấu lưu tách rời, như trong tên tệp của macOS. Bản thân văn bản được truyền đi đúng như đã gõ. `optionsFor` cũng được so sánh theo cách này.
- Trong Vue và Blade, dấu có được tính: `dang` không tìm ra "Đặng". React, HTML, Svelte và Astro thì tìm ra. Hàm `filterOption` có thể quyết định khác.

React: `onSearch` báo nội dung được gõ và xóa. Không có event cho việc mở và đóng, còn nút xóa và việc chọn làm trống văn bản mà không gọi `onSearch`; trong Vue, nút xóa phát `search` với văn bản rỗng. Trang muốn danh sách đầy đủ trở lại sau khi chọn thì tải trong `onChange`.

Khi không có `showSearch`, người dùng không gõ được vào trường. Nhấn một chữ cái sẽ nhảy đến tùy chọn bắt đầu bằng chữ đó.

Trong Svelte, Astro và HTML, select tự lọc các tùy chọn của mình và không có tìm kiếm trên server.

## Nhiều giá trị

`mode="multiple"` hiển thị các giá trị đã chọn dưới dạng tag, và danh sách vẫn mở. `mode="tags"` còn nhận nội dung người dùng tự gõ: nhấn Enter để thêm, và mỗi ký tự trong `tokenSeparators` sẽ kết thúc một tag khi đang gõ hoặc dán. `maxTagCount` hiện đúng số tag đó và đếm số còn lại. Slot `tagRender` vẽ một tag (`{ label, value, closable, onClose }`).

Người dùng gõ một tag rồi làm việc khác mà không nhấn Enter là muốn thêm tag đó. Vì vậy văn bản đã gõ, sau khi bỏ khoảng trắng hai đầu, trở thành tag khi focus rời khỏi trường, khi một cú bấm bên ngoài trường đóng danh sách, và khi submit trong lúc focus vẫn ở trong trường, chẳng hạn `requestSubmit()` (Vue và Blade). Văn bản trùng tên một tùy chọn sẽ lấy tùy chọn đó. Tag đã chọn rồi thì giữ nguyên, còn văn bản bị bỏ. Tên của một tùy chọn bị vô hiệu hóa bị bỏ như trước và không có thông báo cho việc này. Escape bỏ văn bản, bấm vào một tùy chọn thì lấy tùy chọn đó, còn việc một cửa sổ khác nổi lên trước không làm thay đổi gì. Với cú bấm rời khỏi trường, giá trị đổi ngay còn tag được vẽ khi cú bấm đã kết thúc, để không nút nào bị đẩy khỏi vị trí con trỏ. Ở chế độ `multiple`, văn bản chỉ dùng để tìm và bị bỏ.

## Không có gì để chọn

Khi không có tùy chọn nào, danh sách hiện chuỗi `ispa.select.empty` ("No data"), hoặc nội dung của `notFoundContent`, hoặc slot `notFoundContent`. Đặt `:not-found-content="null"` nếu bạn không muốn hiện danh sách; khi có tùy chọn được nạp về trong lúc select đang mở, danh sách sẽ xuất hiện cạnh trường.

## Dạng giá trị

`undefined` và `null` nghĩa là chưa chọn gì. Chuỗi rỗng cũng vậy, trừ khi có một tùy chọn mang giá trị `''` ("Tất cả"): khi đó tùy chọn này được chọn.

`labelInValue` làm cho giá trị có dạng `{ value, label }`. Nhờ vậy, một giá trị đã không còn trong danh sách tùy chọn vẫn hiện được nhãn. Event `change` mang theo giá trị và tùy chọn (hoặc các tùy chọn). Khi xóa một select đơn, component phát `undefined`.

## Danh sách dài

Khi có trên 200 tùy chọn, chỉ những hàng gần vị trí cuộn được đưa vào tài liệu. Nhờ vậy, gõ tìm trong danh sách hàng nghìn mục vẫn nhanh. Lúc này mỗi tùy chọn có thêm `aria-setsize` và `aria-posinset`.

## Bàn phím và trình đọc màn hình

Ô nhập là combobox. `aria-expanded`, `aria-controls` và `aria-activedescendant` trỏ đến danh sách và tùy chọn đang hoạt động. Focus không bao giờ rời khỏi trường. Bản thân ô nhập luôn để trống, nên một đoạn chữ ẩn (`value-text`) chứa nhãn của mọi tùy chọn đã chọn sẽ mô tả ô nhập (`aria-describedby`, đặt sau id mà trang truyền vào). Nút xóa và các nút trên tag không nằm trong thứ tự Tab: với bàn phím, bạn xóa bằng Backspace hoặc Delete. Nút xóa chiếm chỗ của mũi tên khi con trỏ nằm trên trường, và luôn hiện như vậy trên màn hình không có hover.

## Trong biểu mẫu

Component báo thay đổi và sự kiện mất focus cho form item qua tùy chọn plugin `formField`, giống `i-input`. Thông báo mà form item hiện ra sẽ mô tả ô nhập, sau các nhãn đã chọn. Trong biểu mẫu bị disabled, select trông và hoạt động như bị disabled. Khi nằm trong form item, select rộng hết chiều ngang. Ở nơi khác, select chỉ rộng vừa đủ dùng, tối thiểu 120px. Ngoại lệ là khi một class trên phần tử gốc đặt chiều rộng.

Select của Blade ở chế độ `multiple` hoặc `mode="tags"` không gửi gì khi rỗng, nên `x-ispa::form` dùng phương thức POST còn gửi thêm field ẩn `_ispa_fields[]` chứa tên của select. Sau một request bị lỗi, việc thiếu giá trị chỉ có nghĩa là "đã bỏ chọn hết" khi tên đó có trong dữ liệu cũ; nếu người dùng đã gửi một form khác trên trang, select giữ giá trị mà trang truyền vào. Select bị disabled không có dấu này. Form GET và `<form>` do trang tự viết không gửi thêm gì, và khi đó việc thiếu giá trị sẽ giữ nguyên giá trị của trang. Code server lưu `$request->all()` nên bỏ `_ispa_fields` ra.

## Lớp expressive

Khi có `data-motion="expressive"`, panel hiện dần và phóng to từ điểm neo (`animate-pop-in`, 160ms). Gốc phóng to theo `data-placement`, nên panel đã lật lên phía trên điểm neo sẽ mở rộng từ phía dưới. Khi có `data-look="expressive"`, panel là một bề mặt kính mờ (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Khi đóng không có hiệu ứng: panel được gỡ ngay lập tức, nên không còn panel mờ dở nào sót lại. Tám tùy chọn đầu tiên cũng hiện dần, cách nhau 15ms.
