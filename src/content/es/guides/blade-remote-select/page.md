---
title: Elige entre muchos registros en Blade
description: Un select que consulta tu aplicación Laravel mientras una persona escribe, con la ruta, el formulario de edición, la comprobación en el servidor y más de un formulario en una página.
---

`<x-ispa::select show-search :options="$students" />` escribe todas sus opciones en la página. Esto está bien para unos cientos. A partir de la versión 2026.12.28, el select puede consultar en su lugar tu aplicación: indícale una dirección en `remote`. No escribes JavaScript, y el formulario envía el id.

Esta página añade un alumno a un curso. Necesita el paquete de Blade y el plugin de Alpine de la misma versión; consulta [Primeros pasos con Blade](/getting-started/blade). Los nombres y los datos son inventados.

## 1. Escribe la ruta

El select envía una petición `GET` con el texto escrito en `q` y lee JSON. Un paginador de Laravel es una buena respuesta tal como es. Crea `app/Http/Controllers/StudentOptionController.php`:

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

En `routes/web.php`, con `use App\Http\Controllers\StudentOptionController;` al principio:

```php
Route::get('/students/options', StudentOptionController::class)
    ->middleware(['auth', 'throttle:120,1'])
    ->name('students.options');
```

**Esta ruta es una puerta abierta a tus datos, así que te toca protegerla.** El select muestra lo que responde la ruta, y cualquiera que pueda llamarla puede leer todo.

- Haz que la ruta pregunte quién es la persona y si puede ver estos registros. `Gate::authorize` necesita una policy para `Student`, con `php artisan make:policy StudentPolicy --model=Student`.
- Envía solo las columnas que muestra la lista.
- Limita la longitud del texto, el tamaño de una página y el número de peticiones, como arriba.
- Ordena al final por algo que sea único, como el id. De lo contrario, puede faltar un registro entre dos páginas.

## 2. Pon el select en el formulario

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

- **`remote-map`** indica qué clave de un registro es el valor, la etiqueta y la segunda línea. Sin él, las claves son `value`, `label` y `description`. Una clave anidada lleva puntos, como `profile.email`.
- **`options` como función** da el nombre de un alumno que ya está elegido. En ese momento la página solo conoce el id: en un formulario de edición y cuando el formulario vuelve con errores. La función no se llama cuando no hay nada elegido. Sin ella, el campo muestra el id.
- Los ids pueden venir de la última petición, y una persona puede enviar cualquiera. Aplica a la función los mismos límites que a la ruta, por ejemplo `Student::visibleTo(auth()->user())->whereKey($ids)` con un scope propio.

Si tu ruta ya responde con otro formato, `remote-param="search"` cambia el nombre del parámetro, y las claves `items` y `next` de `remote-map` indican la lista y la dirección de la página siguiente.

## 3. Comprueba el id en el servidor

El formulario envía `student_id=17`. Puede enviar cualquier número, también uno que la lista nunca mostró:

```php
public function store(Request $request)
{
    $input = $request->validate(['student_id' => ['required', 'integer', 'exists:students,id']]);
    Gate::authorize('view', Student::findOrFail($input['student_id']));

    Enrolment::create($input);

    return to_route('enrolments.index')->with('status', 'The student was enrolled.');
}
```

Después de un rechazo, el elemento de formulario muestra el mensaje de `student_id`, y el select muestra al alumno que se eligió, gracias a la función del paso 2. No escribes ni `@error` ni `old()`.

## 4. Úsalo en un formulario de edición

Pasa el id guardado con `:value`. El resto no cambia:

```blade
<x-ispa::select id="student" name="student_id" :value="$enrolment->student_id" … />
```

Lo que la persona eligió antes de un rechazo prevalece sobre el valor guardado.

## Lo que ve una persona

| Cuándo | La lista muestra |
| --- | --- |
| Se abre | La primera página de la ruta, sin texto |
| La persona escribe | Una petición 300 ms después de la última tecla. Mientras tanto, los nombres anteriores se ven atenuados y no se pueden elegir |
| No se encuentra nada | Una línea que lo dice |
| La petición falla, o la sesión ha caducado | Una línea que lo dice. Enter o una pulsación sobre ella vuelve a intentarlo |
| Se llega al final de la lista | La página siguiente, cuando la respuesta tiene una |
| Una respuesta anterior llega tarde | Nada: se descarta |

`:debounce="500"` espera más tiempo. `:min-length="2"` solo consulta a partir de la segunda letra y lo indica en la lista. Los textos están en los [archivos de idioma](/getting-started/blade#idioma-numeros-e-iconos), bajo `element.select`.

## Varios formularios en una página

Con un formulario por cada fila, el campo tiene el mismo nombre en todos. Da a cada formulario un `form-key`, para que solo el que se envió vuelva con su alumno y su mensaje:

```blade
@foreach ($courses as $course)
    <x-ispa::form method="post" :action="route('enrolments.store', $course)" :form-key="'enrol-'.$course->id" send-once>
        …
    </x-ispa::form>
@endforeach
```

Da también a cada select su propio `id`, como `:id="'student-'.$course->id"`. [Formularios con los mismos nombres de campo](/getting-started/blade#formularios-y-dialogos-que-guardan) explica los detalles.

## Una lista que depende de otro campo

Vincula la dirección con `x-bind:data-remote`. Los parámetros que tiene la dirección se mantienen en la petición:

```blade
<div x-data="{ school: '1', student: '' }">
    <x-ispa::segmented :options="[['value' => '1', 'label' => 'Main campus'], ['value' => '2', 'label' => 'North campus']]" x-model="school" x-on:change="student = ''" aria-label="School" />
    <x-ispa::select name="student_id" aria-label="Student" :remote="route('students.options')"
        x-model="student" x-bind:data-remote="'{{ route('students.options') }}?school=' + school" />
</div>
```

Un alumno elegido se conserva cuando cambia la dirección, así que vacía tú el campo, como hace aquí `x-on:change`.

## Límites

- Sirve para uno o varios valores de una lista, con `multiple`. No sirve para tags que la persona inventa (`mode="tags"`), y no tiene grupos.
- Sin JavaScript, el campo muestra y envía su primer valor, y no se puede cambiar.
- El [auto-complete](/components/auto-complete) de Blade sigue tomando sus sugerencias de la página.
- Dentro de un componente de Livewire, pon el select dentro de `<div wire:ignore>`. Livewire no tiene soporte oficial; consulta [los límites](/guides/existing-laravel#limites-conocidos).
- En Vue y React escribes tú la petición; consulta [Vue](/getting-started/vue#busqueda-en-un-servidor) y [React](/getting-started/react#busqueda-en-un-servidor).

El [select](/components/select) tiene la referencia completa. La aplicación [Inscripción a cursos](/showcase/courses) lo usa para buscar un alumno.
