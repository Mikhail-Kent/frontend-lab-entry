import { useState } from 'react';
import SearchBox from './components/SearchBox';
import NameList from './components/NameList';
import './App.css';

function App() {
  const students = [
    'Александр Петров',
    'Борис Сидоров',
    'Виктор Иванов',
    'Глеб Морозов',
    'Дмитрий Волков',
    'Евгений Соколов',
    'Жан-Пьер Куприн',
    'Зоя Леонова',
    'Иван Орлов',
    'Константин Уваров',
    'Лиана Филипова',
    'Максим Белов',
    'Николай Громов',
    'Ольга Киселёва',
    'Павел Новиков',
  ];

  const [searchValue, setSearchValue] = useState('');

  const filteredNames = students.filter((name) =>
    name.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>Список студентов</h1>
      </header>

      <main className="app-main">
        <SearchBox value={searchValue} onChange={setSearchValue} />
        
        <div className="results-info">
          <p>Найдено: {filteredNames.length}</p>
        </div>

        <NameList names={filteredNames} />
      </main>
    </div>
  );
}

export default App;
