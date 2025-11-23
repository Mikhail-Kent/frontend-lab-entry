import { FC } from 'react';

interface NameListProps {
  names: string[];
}

const NameList: FC<NameListProps> = ({ names }) => {
  if (names.length === 0) {
    return <p className="empty-message">Пусто</p>;
  }

  return (
    <div className="name-list">
      <ul>
        {names.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </div>
  );
};

export default NameList;
