import React, { useEffect, useState } from 'react';

function App() {
    const [name, setName] = useState('');
    const [names, setNames] = useState([]);

    useEffect(() => {
        const storedNames = JSON.parse(localStorage.getItem('names')) || [];
        setNames(storedNames);
    }, []);

    const addName = () => {
        if (name.trim()) {
            const updatedNames = [...names, name];
            setNames(updatedNames);
            localStorage.setItem('names', JSON.stringify(updatedNames));
            setName(''); 
        }
    };

    return (
        <div>
            <h1>Список имен</h1>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Введите имя"
            />
            <button onClick={addName}>Добавить имя</button>
            <ul>
                {names.map((name, index) => (
                    <li key={index}>{name}</li>
                ))}
            </ul>
        </div>
    );
}

export default App;
