---
title: Chọn từ nhiều bản ghi trong Blade
description: Select hỏi ứng dụng Laravel của bạn trong lúc người dùng gõ, kèm route, form sửa, phần kiểm tra trên server và trường hợp nhiều form trên một trang.
---

`<x-ispa::select show-search :options="$students" />` ghi mọi lựa chọn vào trang, và cách này ổn với khoảng vài trăm lựa chọn. Từ bản 2026.12.28, select có thể hỏi ứng dụng của bạn, chỉ cần truyền một địa chỉ vào `remote`. Bạn không phải viết JavaScript, và form gửi đi id.

Ví dụ trong trang này thêm một học viên vào khóa học. Bạn cần package Blade và plugin Alpine cùng phiên bản, xem [Bắt đầu với Blade](/getting-started/blade). Tên và dữ liệu đều là giả định.

## 1. Viết route

Select gửi một request `GET` với nội dung đã gõ trong `q`, rồi đọc JSON. Bạn có thể trả thẳng một paginator của Laravel. Tạo file `app/Http/Controllers/StudentOptionController.php`:

```php
<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class StudentOptionController extends Controller
{
    public function __invoke(Request $request)
    {
        Gate::authorize('viewAny', Student::class);
        $text = $request->validate(['q' => ['nullable', 'string', 'max:80']])['q'] ?? '';

        return Student::query()
            ->whereLike('name', '%'.addcslashes($text, '%_\\').'%')
            ->orderBy('name')
            ->orderBy('id')
            ->simplePaginate(20, ['id', 'name', 'email']);
    }
}
```

Trong `routes/web.php`, thêm `use App\Http\Controllers\StudentOptionController;` ở đầu file:

```php
Route::get('/students/options', StudentOptionController::class)
    ->middleware(['auth', 'throttle:120,1'])
    ->name('students.options');
```

**Route này là một cánh cửa mở vào dữ liệu của bạn, nên bạn phải tự bảo vệ nó.** Select hiển thị những gì route trả về, và ai gọi được route thì đọc được toàn bộ.

- Route phải kiểm tra người gọi là ai và họ có được xem các bản ghi này không. `Gate::authorize` cần một policy cho `Student`, tạo bằng `php artisan make:policy StudentPolicy --model=Student`.
- Chỉ trả về những cột mà danh sách hiển thị.
- Giới hạn độ dài nội dung tìm, số bản ghi mỗi trang và số request, như ví dụ trên.
- Tiêu chí sắp xếp cuối cùng phải là một giá trị không trùng, chẳng hạn id. Nếu không, có thể có bản ghi bị sót giữa hai trang.

## 2. Đặt select vào form

```blade
<x-ispa::form method="post" :action="route('enrolments.store')" send-once>
    <x-ispa::form-item name="student_id" label="Student" html-for="student" required>
        <x-ispa::select
            id="student"
            name="student_id"
            placeholder="Name of the student"
            allow-clear
            :remote="route('students.options')"
            :remote-map="['value' => 'id', 'label' => 'name', 'description' => 'email']"
            :options="fn (array $ids) => \App\Models\Student::whereKey($ids)->get(['id as value', 'name as label'])"
        />
    </x-ispa::form-item>
    <x-ispa::button native-type="submit" variant="primary">Enrol</x-ispa::button>
</x-ispa::form>
```

- **`remote-map`** cho biết key nào của bản ghi là giá trị, nhãn và dòng phụ. Nếu không khai báo, các key là `value`, `label` và `description`. Key lồng nhau viết bằng dấu chấm, như `profile.email`.
- **`options` ở dạng hàm** cung cấp tên của học viên đã được chọn sẵn. Lúc đó trang chỉ biết id, tức là ở form sửa và khi form quay lại kèm lỗi. Nếu chưa chọn gì thì hàm không được gọi. Không có hàm này, ô chọn sẽ hiển thị id.
- Các id này có thể đến từ request trước đó, mà người dùng thì gửi được id bất kỳ. Vì vậy, hàm cũng phải giới hạn giống như route, chẳng hạn `Student::visibleTo(auth()->user())->whereKey($ids)` với một scope của riêng bạn.

Nếu route có sẵn của bạn trả về dạng khác, bạn đổi tên tham số bằng `remote-param="search"`, còn hai key `items` và `next` của `remote-map` chỉ ra danh sách và địa chỉ của trang tiếp theo.

## 3. Kiểm tra id trên server

Form gửi đi `student_id=17`. Người dùng có thể gửi bất kỳ số nào, kể cả số chưa từng xuất hiện trong danh sách:

```php
public function store(Request $request)
{
    $input = $request->validate(['student_id' => ['required', 'integer', 'exists:students,id']]);
    Gate::authorize('view', Student::findOrFail($input['student_id']));

    Enrolment::create($input);

    return to_route('enrolments.index')->with('status', 'The student was enrolled.');
}
```

Khi form bị trả lại, form item hiển thị thông báo của `student_id`, còn select hiển thị học viên đã chọn nhờ hàm ở bước 2. Bạn không cần viết `@error` hay `old()`.

## 4. Dùng trong form sửa

Bạn truyền id đang lưu vào `:value`, các phần còn lại giữ nguyên:

```blade
<x-ispa::select id="student" name="student_id" :value="$enrolment->student_id" … />
```

Nếu người dùng đã chọn giá trị khác rồi form bị trả lại, lựa chọn đó được ưu tiên hơn giá trị đang lưu.

## Người dùng nhìn thấy gì

| Khi nào | Danh sách hiển thị |
| --- | --- |
| Vừa mở | Trang đầu tiên của route, khi chưa có nội dung tìm |
| Người dùng gõ | Request được gửi sau phím cuối cùng 300 ms. Trong lúc chờ, các tên cũ mờ đi và không chọn được |
| Không tìm thấy gì | Một dòng báo không có kết quả |
| Request thất bại, hoặc phiên đăng nhập đã hết | Một dòng báo lỗi. Nhấn Enter hoặc bấm vào dòng đó để thử lại |
| Cuộn đến cuối danh sách | Trang tiếp theo, nếu phản hồi có trang tiếp theo |
| Phản hồi cũ về muộn | Không có gì, vì phản hồi này bị bỏ qua |

`:debounce="500"` làm select đợi lâu hơn. Với `:min-length="2"`, select chỉ hỏi server từ chữ cái thứ hai và ghi điều đó trong danh sách. Các dòng chữ này nằm trong [file ngôn ngữ](/getting-started/blade#ngon-ngu-so-va-icon), dưới `element.select`.

## Nhiều form trên một trang

Khi mỗi dòng có một form, trường ở mọi form đều trùng tên. Bạn cho mỗi form một `form-key`, để chỉ form vừa gửi quay lại kèm học viên và thông báo của nó:

```blade
@foreach ($courses as $course)
    <x-ispa::form method="post" :action="route('enrolments.store', $course)" :form-key="'enrol-'.$course->id" send-once>
        …
    </x-ispa::form>
@endforeach
```

Mỗi select cũng cần một `id` riêng, như `:id="'student-'.$course->id"`. Chi tiết có ở phần [Nhiều form trùng tên trường](/getting-started/blade#form-va-hop-thoai-khi-dang-luu).

## Danh sách phụ thuộc vào trường khác

Bạn gắn địa chỉ bằng `x-bind:data-remote`. Các tham số có sẵn trên địa chỉ vẫn được giữ trong request:

```blade
<div x-data="{ school: '1', student: '' }">
    <x-ispa::segmented :options="[['value' => '1', 'label' => 'Main campus'], ['value' => '2', 'label' => 'North campus']]" x-model="school" x-on:change="student = ''" aria-label="School" />
    <x-ispa::select name="student_id" aria-label="Student" :remote="route('students.options')"
        x-model="student" x-bind:data-remote="'{{ route('students.options') }}?school=' + school" />
</div>
```

Học viên đã chọn vẫn còn khi địa chỉ thay đổi, nên bạn phải tự xóa ô này, như `x-on:change` trong ví dụ.

## Giới hạn

- Select kiểu này dùng để chọn một giá trị, hoặc nhiều giá trị với `multiple`, từ một danh sách. Nó không dành cho tag do người dùng tự nghĩ ra (`mode="tags"`) và không có nhóm.
- Khi không có JavaScript, ô chọn hiển thị và gửi giá trị ban đầu, và không đổi được.
- [Auto-complete](/components/auto-complete) của Blade vẫn lấy gợi ý từ trong trang.
- Trong một component Livewire, bạn đặt select trong `<div wire:ignore>`. Livewire chưa được hỗ trợ chính thức, xem [phần giới hạn](/guides/existing-laravel#gioi-han-da-biet).
- Trong Vue và React, bạn tự viết phần gửi request, xem [Vue](/getting-started/vue#tim-kiem-tren-server) và [React](/getting-started/react#tim-kiem-tren-server).

Toàn bộ tài liệu tham chiếu nằm ở trang [select](/components/select). Ứng dụng [Đăng ký khóa học](/showcase/courses) dùng select này để tìm học viên.
