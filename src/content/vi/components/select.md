---
summary: "Ô chọn một hoặc nhiều tùy chọn từ danh sách. Hỗ trợ tìm kiếm, tag, nhóm tùy chọn và danh sách dài."
keyboard:
  - "mở danh sách; chuyển đến tùy chọn khả dụng kế tiếp hoặc trước đó"
  - "mở danh sách; chọn tùy chọn đang được đánh dấu. Enter không bao giờ gửi form chứa ô này"
  - "mở danh sách, khi ô không cho gõ"
  - "đóng danh sách, bỏ nội dung đã gõ và giữ nguyên giá trị"
  - "đóng danh sách và chuyển focus sang phần tử kế tiếp; ở chế độ tags, nội dung đã gõ trở thành một tag"
  - "nhảy nhanh trong danh sách"
  - "chế độ multiple và tags: xóa giá trị được chọn gần nhất khi chưa gõ chữ nào"
  - "chế độ một giá trị có allowClear: xóa giá trị khi danh sách đang đóng"
  - "khi không có tìm kiếm: nhảy đến tùy chọn bắt đầu bằng các chữ cái đã gõ"
reduced:
  - "danh sách xuất hiện ngay lập tức"
  - "mũi tên xoay ngay lập tức"
---
# Select

Select cho người dùng chọn từ một danh sách. Giá trị đã chọn nằm trong `v-model`, và là một mảng khi dùng chế độ `multiple` hoặc `tags`.

## Tùy chọn

- `options` nhận danh sách giá trị, danh sách object dạng `{ label, value, disabled }`, hoặc danh sách nhóm dạng `{ label, options: [...] }`. Nếu dữ liệu của bạn dùng tên trường khác, hãy khai báo qua `fieldNames`, ví dụ `{ label: 'name', value: 'id', options: 'children', groupLabel: 'title' }`.
- Bạn cũng có thể đặt các phần tử `i-select-option` trong slot, có hoặc không bọc trong `i-select-opt-group`. Select đọc các phần tử này rồi tự vẽ từng hàng, nên `v-for` và `v-if` vẫn hoạt động như trên mọi phần tử khác.
- Object của một tùy chọn còn có thể có `description` (dòng thứ hai) và `avatar` (URL của ảnh, hoặc `''` để hiện chữ cái đầu của nhãn). Xem mục "Avatar và dòng mô tả" bên dưới.
- Các giá trị không được trùng nhau, vì select tìm tùy chọn theo giá trị.
- Khi trang truyền danh sách mới trong lúc select đang mở, tùy chọn đang được đánh dấu vẫn giữ nguyên nếu còn trong danh sách. Sau khi người dùng gõ nội dung mới, kết quả khớp đầu tiên được đánh dấu.
- Slot `option` vẽ một hàng từ các trường của tùy chọn. Với giá trị đã chọn, ô hiển thị nội dung hoặc nhãn riêng của tùy chọn đó.

## Avatar và dòng mô tả

Tùy chọn có `description` hoặc `avatar` được vẽ thành một hàng hai dòng, cao 48px. Hàng gồm một ảnh tròn 24px, nhãn, và dòng `description` màu nhạt bên dưới. Khi `avatar` là `''`, ảnh được thay bằng chữ cái đầu của hai từ đầu trong nhãn. Mọi hàng trong danh sách có cùng chiều cao, nên với danh sách dài, select vẫn chỉ vẽ các hàng gần vị trí cuộn. Trong ô, giá trị đã chọn chỉ hiện nhãn, còn ở chế độ `multiple` và `tags`, tag có thêm ảnh 16px. Nếu bạn truyền slot `option`, slot đó vẽ cả hàng như trước.

Trình đọc màn hình đọc cả nhãn lẫn mô tả qua `aria-activedescendant`, vì tên của tùy chọn gồm hai dòng này, còn ảnh chỉ để trang trí. Bộ lọc mặc định cũng khớp theo cả nhãn và mô tả, nên người dùng gõ username là tìm được người. Với ô chọn người trong trang quản trị, nhãn là tên người, còn mô tả là username. `select` của Blade nhận các khóa này ở dạng tìm kiếm và dạng nhiều giá trị. Khi không có `show-search`, `multiple` hay `mode="tags"`, component Blade tạo ra thẻ `<select>` gốc và thẻ này chỉ hiện nhãn.

## Tìm kiếm

`showSearch` cho phép người dùng gõ vào ô để tìm. Danh sách được lọc theo `optionFilterProp`, mặc định là `value` của tùy chọn. Thông thường bạn nên đặt là `label`, còn `children` là phần chữ của một `i-select-option`. Để lọc theo cách khác, bạn truyền cho `filterOption` một hàm `(input, option)`. Nếu truyền `false`, select không tự lọc nữa, và trang phải đưa ra các tùy chọn mới mỗi khi nhận event `search`. Đây là cách dùng khi tìm kiếm trên server. Khi người dùng chọn một tùy chọn hoặc đóng danh sách, nội dung đã gõ bị xóa mà không phát `search`. Vì vậy, nếu cần danh sách đầy đủ trở lại, trang tự đặt lại danh sách ở `dropdownVisibleChange`. Giá trị đã chọn vẫn giữ nhãn của nó, dù kết quả tìm kiếm tiếp theo không còn chứa tùy chọn đó.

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

`optionsFor` là từ khóa mà `options` đang ứng với. Bạn nên giữ cả hai trong cùng một giá trị để chúng luôn thay đổi cùng lúc. Khi người dùng đã gõ từ khóa khác, các tùy chọn cũ vẫn hiển thị nhưng bị vô hiệu hóa. Nhờ vậy, dù họ nhấn Enter, phím mũi tên hay bấm chuột, kết quả của lần tìm cũ không bị chọn nhầm thành kết quả của lần tìm mới, và Enter cũng không gửi form. Khi `optionsFor` trùng với nội dung đã gõ, tùy chọn đầu tiên được đánh dấu sẵn. Điều này xảy ra sau mỗi lần có kết quả, kể cả khi đó vẫn là mảng cũ, và xảy ra ngay khi người dùng sửa lại lỗi gõ. Khoảng trắng ở hai đầu từ khóa không được tính.

- Bạn không cần xử lý thêm gì cho kết quả về muộn, khoảng chờ trước khi gửi request và request bị hủy, vì các tùy chọn lúc đó đang thuộc về một từ khóa khác.
- Sau một request thất bại, hãy đặt danh sách rỗng cho từ khóa đó và báo trong `notFoundContent` rằng việc tìm kiếm đã thất bại. Nếu bạn giữ danh sách cũ và từ khóa cũ, các tùy chọn vẫn bị vô hiệu hóa cho đến khi có kết quả tiếp theo.
- Nếu trang chỉ tìm khi từ khóa đủ một số ký tự, bạn cũng đặt danh sách rỗng cho những từ khóa ngắn hơn và ghi trong `notFoundContent` cần bao nhiêu ký tự. Nếu không, người dùng chỉ thấy các dòng bị vô hiệu hóa.
- Hàm `filterOption` nhận từ khóa đã bỏ khoảng trắng ở hai đầu, và nhận tùy chọn đúng như trang cung cấp.
- Sau khi người dùng chọn, và khi danh sách đóng, ô trống trở lại mà không tìm kiếm. Khi đó họ chọn được các tùy chọn của lần tìm cuối, và cả các tùy chọn của `''`.
- Các giá trị đã chọn không bị ảnh hưởng. Ở chế độ `tags`, người dùng luôn thêm được chính nội dung đã gõ, hoặc tùy chọn có đúng tên đó.

Khi không có `optionsFor`, select chỉ dựa vào những gì nó nhận được. Sau khi người dùng gõ nội dung mới, không tùy chọn nào được đánh dấu sẵn cho đến khi trang truyền mảng `options` mới. Vì vậy Enter không chọn gì, trừ chính nội dung đã gõ ở chế độ `tags`. Các tùy chọn cũng bị vô hiệu hóa khi `loading` là true mà danh sách vẫn như cũ. Tuy nhiên, cách này không xử lý được ba trường hợp: trang tạo mảng `options` mới ở mỗi lần render mà không đặt `loading` trong lúc chờ gửi request, kết quả về muộn, và request thất bại. Khi đó bạn cần truyền `optionsFor`. Trang tạo mảng ngay trong template, như `:options="rows.map(…)"`, cũng vậy, vì mỗi lần render lại tạo ra một mảng mới từ các dòng cũ, trông giống như đã có kết quả mới.

Khi `filterOption` là true hoặc là một hàm, select tự lọc nên không cần đến những điều trên.

### Tùy chọn lấy từ server trong Blade

`remote` là địa chỉ cung cấp các tùy chọn. Khi danh sách mở ra, combobox hỏi địa chỉ này để lấy những tùy chọn đầu tiên, sau đó hỏi theo nội dung người dùng gõ. Trang không cần viết script, và form gửi đi id.

```blade
<x-ispa::select name="student_id" placeholder="Name or email" allow-clear
    :remote="route('students.options')" :remote-map="['value' => 'id', 'label' => 'name', 'description' => 'email']"
    :value="$enrolment->student_id"
    :options="fn (array $ids) => Student::whereKey($ids)->get(['id as value', 'name as label'])" />
```

```php
Route::get('students/options', function (Request $request) {
    Gate::authorize('viewAny', Student::class);
    $text = $request->validate(['q' => 'nullable|string|max:80'])['q'] ?? '';

    return Student::where('name', 'like', '%'.addcslashes($text, '%_\\').'%')->orderBy('name')->orderBy('id')->simplePaginate(20, ['id', 'name', 'email']);
})->middleware(['auth', 'throttle:120,1'])->name('students.options');
```

- **Giá trị đầu tiên.** `options` ở dạng hàm nhận các giá trị đang được chọn và trả về tùy chọn của chúng: của bản ghi, hoặc của request trước khi form quay lại kèm lỗi. Hàm không được gọi khi chưa chọn gì. Giá trị của request trước do trình duyệt gửi lên, nên bạn hãy đặt cho hàm những giới hạn giống như của route. Giá trị nào không có tùy chọn thì hiển thị chính nó.
- **Request** là một `GET` mang nội dung đã gõ trong `q`, hoặc trong tham số do `remote-param` chỉ định, bên cạnh các tham số có sẵn trên địa chỉ. Request có `Accept: application/json`, nên Laravel trả về mã trạng thái chứ không chuyển hướng tới trang đăng nhập. Trình duyệt gửi cookie khi địa chỉ cùng origin.
- **Phản hồi** là một danh sách, hoặc một object có danh sách trong `data`, đúng như paginator và API resource trả về. Mỗi phần tử có `value` và `label`, có thể thêm `description` và `disabled`. `remote-map` khai báo tên key khác, với dấu chấm cho key lồng nhau. `items` và `next` chỉ ra danh sách và địa chỉ của trang tiếp theo. Dòng thứ hai hiện ra khi map có `description`.
- **Các trang tiếp theo.** Nếu có `next_page_url` hoặc `links.next`, trang kế tiếp được thêm vào khi người dùng đi đến cuối danh sách. Select chỉ dùng các tham số của địa chỉ đó, nên địa chỉ có thể thiếu nội dung tìm, và có thể do một ứng dụng nằm sau proxy tạo ra. Hãy sắp xếp truy vấn theo một giá trị không trùng, chẳng hạn thêm id ở cuối.
- `debounce` là 300 ms tính từ phím cuối cùng. `min-length` yêu cầu gõ đủ số ký tự rồi mới hỏi, và danh sách ghi rõ điều đó. Trong lúc chờ kết quả cho nội dung mới, các tùy chọn cũ mờ đi và không chọn được. Phản hồi cũ về sau cùng sẽ bị bỏ qua, kể cả khi server vẫn xử lý tiếp sau khi request đã bị hủy.
- Khi request thất bại, danh sách báo lỗi. Người dùng nhấn Enter hoặc bấm vào dòng đó để thử lại. Các dòng chữ nằm ở `element.select.loading`, `error` và `short` trong file ngôn ngữ.
- Mọi tên đều được ghi ra dưới dạng văn bản, không bao giờ là HTML.
- Khi địa chỉ phụ thuộc vào một trường khác, bạn gắn `x-bind:data-remote` trên select. Giá trị đã chọn vẫn còn, nên bạn hãy xóa nó qua `x-model` khi nó không còn phù hợp.
- Ai được xem các tùy chọn và mỗi người được gửi bao nhiêu request là do route quyết định. Khi nhận form, server cũng phải kiểm tra id, vì người dùng có thể gửi id bất kỳ.
- `remote` không dùng được với `mode="tags"` và với nhóm. Khi không có JavaScript, ô hiển thị giá trị đầu tiên và gửi giá trị đó.

### Văn bản của bộ gõ

Khi gõ tiếng Việt kiểu Telex hoặc gõ pinyin, bộ gõ có thể ghép một từ trước khi từ đó được chốt. Trong lúc đó, ở mọi package web, ô vẫn hiển thị đoạn chữ đang ghép và select lọc các tùy chọn của chính nó theo đoạn chữ này.

- `search` (`onSearch` trong React) không chạy sau mỗi phím. Event này được phát ngay khi từ đã gõ xong, hoặc khi đoạn chữ đang ghép không đổi trong 400 ms, và mỗi đoạn chữ chỉ được báo một lần. Trên Android, phần lớn bàn phím ghép chữ cho mọi từ, kể cả tiếng Anh, nên người dùng gõ `heron` rồi chờ một chút sẽ nhận được kết quả.
- Sau khoảng dừng như vậy, kết quả hiện trong danh sách. Người dùng có thể bấm để chọn, hoặc nhấn Enter khi đã gõ xong từ.
- Phím Enter không chọn kết quả mà server tìm được cho đoạn chữ trước đó, kể cả khi kết quả về trong lúc người dùng còn đang gõ.
- Khi một phím thuộc về bộ gõ (Enter, Escape, các phím mũi tên), component không chọn gì, không thêm tag và không đóng gì. Ký tự phân tách cũng chỉ kết thúc một tag khi từ đã gõ xong.
- Các chữ cái được so sánh theo bản chất của chúng, không phụ thuộc cách lưu dấu. Vì vậy "Đặng" tìm được cả tên có dấu lưu tách rời, như trong tên tệp của macOS. Đoạn chữ vẫn được truyền đi đúng như đã gõ. `optionsFor` cũng được so sánh theo cách này.
- Vue và Blade có phân biệt dấu, nên từ khóa `dang` không tìm ra "Đặng", còn React, HTML, Svelte và Astro thì tìm ra. Bạn có thể đổi cách so sánh bằng hàm `filterOption`.

Trong React, `onSearch` báo nội dung được gõ và xóa. React không có event cho việc mở và đóng danh sách. Nút xóa và thao tác chọn làm trống nội dung mà không gọi `onSearch`, khác với Vue, nơi nút xóa phát `search` với chuỗi rỗng. Nếu muốn danh sách đầy đủ trở lại sau khi người dùng chọn, bạn tải lại trong `onChange`.

Khi không có `showSearch`, người dùng không gõ được vào ô. Nếu nhấn một chữ cái, họ được đưa đến tùy chọn bắt đầu bằng chữ đó.

Trong Svelte, Astro và HTML, select tự lọc các tùy chọn của mình và không có tìm kiếm trên server.

## Nhiều giá trị

`mode="multiple"` hiển thị các giá trị đã chọn dưới dạng tag và giữ danh sách mở. `mode="tags"` còn nhận cả nội dung người dùng tự gõ. Họ nhấn Enter để thêm một tag, và mỗi ký tự trong `tokenSeparators` cũng kết thúc một tag khi đang gõ hoặc dán. `maxTagCount` giới hạn số tag được hiện, phần còn lại chỉ hiện số lượng. Slot `tagRender` vẽ một tag (`{ label, value, closable, onClose }`).

Khi người dùng gõ một tag rồi chuyển sang việc khác mà không nhấn Enter, component hiểu là họ muốn thêm tag đó. Vì vậy nội dung đã gõ, sau khi bỏ khoảng trắng hai đầu, trở thành tag khi focus rời khỏi ô, khi một cú bấm bên ngoài đóng danh sách, và khi form được gửi trong lúc focus vẫn ở trong ô, chẳng hạn bằng `requestSubmit()` (Vue và Blade). Nếu nội dung trùng tên một tùy chọn, tùy chọn đó được chọn. Nếu tag đã được chọn từ trước, tag giữ nguyên và nội dung vừa gõ bị bỏ. Nếu nội dung là tên của một tùy chọn bị vô hiệu hóa, nó bị bỏ như trước và không có thông báo. Phím Escape bỏ nội dung đã gõ, còn khi bấm vào một tùy chọn thì tùy chọn đó được chọn thay. Việc một cửa sổ khác nổi lên trước không làm thay đổi gì. Với cú bấm ra ngoài ô, giá trị đổi ngay nhưng tag chỉ được vẽ khi cú bấm đã kết thúc, để không nút nào bị đẩy khỏi vị trí con trỏ. Ở chế độ `multiple`, nội dung đã gõ chỉ dùng để tìm nên sẽ bị bỏ.

## Không có gì để chọn

Khi không có tùy chọn nào, danh sách hiện dòng chữ `ispa.select.empty` ("No data"), hoặc nội dung của `notFoundContent`, hoặc slot `notFoundContent`. Nếu không muốn hiện danh sách trong trường hợp này, bạn đặt `:not-found-content="null"`. Khi có tùy chọn được tải về trong lúc select đang mở, danh sách sẽ xuất hiện cạnh ô.

## Dạng giá trị

`undefined` và `null` nghĩa là chưa chọn gì. Chuỗi rỗng cũng vậy, trừ khi có một tùy chọn mang giá trị `''` ("Tất cả"), lúc đó tùy chọn này được chọn.

Với `labelInValue`, giá trị có dạng `{ value, label }`, nên một giá trị không còn trong danh sách tùy chọn vẫn hiện được nhãn. Event `change` mang theo giá trị và tùy chọn (hoặc các tùy chọn). Khi người dùng xóa giá trị của select đơn, component phát `undefined`.

## Danh sách dài

Khi có trên 200 tùy chọn, select chỉ đưa vào tài liệu những hàng gần vị trí cuộn, nên người dùng gõ tìm trong danh sách hàng nghìn mục vẫn nhanh. Lúc này mỗi tùy chọn có thêm `aria-setsize` và `aria-posinset`.

## Bàn phím và trình đọc màn hình

Danh sách mang tên của trường (Vue, React, Blade): lấy từ `aria-label`, nếu không có thì lấy chữ trong `<label>`, sau cùng mới đến placeholder.

Ô nhập có vai trò combobox, với `aria-expanded`, `aria-controls` và `aria-activedescendant` trỏ đến danh sách và tùy chọn đang được đánh dấu. Focus không bao giờ rời khỏi ô. Vì bản thân ô nhập luôn trống, một đoạn chữ ẩn (`value-text`) chứa nhãn của mọi tùy chọn đã chọn được dùng để mô tả ô (`aria-describedby`, đặt sau id mà trang truyền vào). Nút xóa và các nút trên tag không nằm trong thứ tự Tab, nên khi dùng bàn phím, người dùng xóa bằng Backspace hoặc Delete. Nút xóa thay chỗ mũi tên khi con trỏ nằm trên ô, và luôn hiện trên những màn hình không có hover.

## Trong biểu mẫu

Qua tùy chọn plugin `formField`, component báo cho form item biết khi giá trị thay đổi và khi mất focus, giống `i-input`. Thông báo của form item được dùng để mô tả ô nhập, đặt sau các nhãn đã chọn. Trong form bị disabled, select trông và hoạt động như bị disabled. Khi nằm trong form item, select rộng hết chiều ngang. Ở nơi khác, select chỉ rộng vừa đủ dùng, tối thiểu 120px, trừ khi một class trên phần tử gốc đặt chiều rộng khác.

Select của Blade ở chế độ `multiple` hoặc `mode="tags"` không gửi gì khi rỗng. Vì vậy, `x-ispa::form` dùng phương thức POST gửi thêm field ẩn `_ispa_fields[]` chứa tên của select. Nhờ field này, sau một request bị lỗi, việc thiếu giá trị chỉ được hiểu là "đã bỏ chọn hết" khi tên của select có trong dữ liệu cũ. Nếu người dùng đã gửi một form khác trên trang, select giữ giá trị mà trang truyền vào. Select bị disabled không gửi field này. Form GET và `<form>` do trang tự viết cũng không gửi thêm gì, nên khi thiếu giá trị, select giữ nguyên giá trị của trang. Nếu code trên server lưu `$request->all()`, bạn nên bỏ `_ispa_fields` ra.

## Lớp expressive

Khi có `data-motion="expressive"`, danh sách hiện dần và phóng to từ ô chọn (`animate-pop-in`, 160ms). Gốc phóng to theo `data-placement`, nên khi danh sách đã lật lên phía trên, nó mở rộng từ phía dưới. Khi có `data-look="expressive"`, danh sách dùng bề mặt kính mờ (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Lúc đóng không có hiệu ứng, danh sách được gỡ ngay nên không còn sót lại phần đang mờ dở. Tám tùy chọn đầu tiên cũng hiện dần, cách nhau 15ms.
