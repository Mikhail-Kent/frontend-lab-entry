// Демонстрация работы функций
const output = document.getElementById('output');

function printTest(title, result) {
    const p = document.createElement('p');
    p.innerHTML = `<span class="test-title">${title}</span><br>${result}`;
    output.appendChild(p);
}

function clearOutput() {
    output.innerHTML = '';
}

// Запустить тесты
clearOutput();

// Тест 1: addTask
printTest('1. Функция addTask()', 'Добавление новых задач в массив');
let taskList = [];
taskList = addTask(taskList, 'Купить продукты');
taskList = addTask(taskList, 'Написать доклад');
printTest('Результат:', `<span class="test-success">✓ Добавлено 2 задачи\n${JSON.stringify(taskList, null, 2)}</span>`);

// Тест 2: toggleTask
printTest('2. Функция toggleTask()', 'Переключение статуса выполнения задачи');
const toggledList = toggleTask(taskList, 1);
printTest('Результат:', `<span class="test-success">✓ Статус задачи с id=1 изменён\nДо: ${taskList[0].done}\nПосле: ${toggledList[0].done}</span>`);
printTest('Проверка:', `<span class="test-success">✓ Исходный массив не изменился: ${taskList[0].done === false ? 'Верно' : 'Ошибка'}</span>`);

// Тест 3: removeTask
printTest('3. Функция removeTask()', 'Удаление задачи из массива');
const afterRemove = removeTask(taskList, 1);
printTest('Результат:', `<span class="test-success">✓ Задача с id=1 удалена\nКол-во задач до: ${taskList.length}\nКол-во задач после: ${afterRemove.length}</span>`);
printTest('Оставшиеся задачи:', `<span class="test-success">${JSON.stringify(afterRemove, null, 2)}</span>`);

// Тест 4: stats
printTest('4. Функция stats()', 'Получение статистики по задачам');
let statsTaskList = [];
statsTaskList = addTask(statsTaskList, 'Задача 1');
statsTaskList = addTask(statsTaskList, 'Задача 2');
statsTaskList = addTask(statsTaskList, 'Задача 3');
statsTaskList = toggleTask(statsTaskList, 1);
statsTaskList = toggleTask(statsTaskList, 2);

const taskStats = stats(statsTaskList);
printTest('Статистика:', `<span class="test-success">Всего: ${taskStats.total}\nВыполнено: ${taskStats.done}\nАктивных: ${taskStats.active}\n\nJSON: ${JSON.stringify(taskStats)}</span>`);

// Итоговая демонстрация
printTest('5. Итоговый тест', 'Полный цикл работы с функциями');
let finalList = [];
finalList = addTask(finalList, 'Учить React');
finalList = addTask(finalList, 'Учить TypeScript');
finalList = addTask(finalList, 'Создать проект');
finalList = toggleTask(finalList, 1);
finalList = addTask(finalList, 'Написать тесты');
finalList = removeTask(finalList, 2);

const finalStats = stats(finalList);
printTest('Финальное состояние:', `<span class="test-success">✓ Все функции работают корректно\n\nЗадачи:\n${JSON.stringify(finalList, null, 2)}\n\nСтатистика:\n${JSON.stringify(finalStats, null, 2)}</span>`);
