// Тип для задачи
// { id: number, title: string, done: boolean }

// Добавить новую задачу в массив
function addTask(list, title) {
    const newTask = {
        id: list.length > 0 ? Math.max(...list.map(t => t.id)) + 1 : 1,
        title: title,
        done: false
    };
    return [...list, newTask];
}

// Переключить статус выполнения задачи
function toggleTask(list, id) {
    return list.map(task => 
        task.id === id ? { ...task, done: !task.done } : task
    );
}

// Удалить задачу из массива
function removeTask(list, id) {
    return list.filter(task => task.id !== id);
}

// Получить статистику по задачам
function stats(list) {
    const total = list.length;
    const done = list.filter(task => task.done).length;
    const active = total - done;
    
    return {
        total: total,
        done: done,
        active: active
    };
}

// Экспорт функций для использования в других модулях
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { addTask, toggleTask, removeTask, stats };
}
