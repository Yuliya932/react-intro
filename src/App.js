import React, { useState } from 'react';
import './styles.css';

function App() {
    const [todos, setTodos] = useState([
        { id: 1, text: 'Изучить React', completed: false },
        { id: 2, text: 'Создать чеклист', completed: true },
        { id: 3, text: 'Добавить редактирование задач', completed: false }
    ]);

    const [filter, setFilter] = useState('all');
    const [newTodoText, setNewTodoText] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState('');

    // Добавление новой задачи
    const addTodo = () => {
        if (newTodoText.trim()) {
            const newTodo = {
                id: Date.now(),
                text: newTodoText.trim(),
                completed: false
            };
            setTodos([...todos, newTodo]);
            setNewTodoText('');
        }
    };

    // Удаление задачи
    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    // Переключение статуса выполнения
    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    // Начало редактирования
    const startEditing = (id, text) => {
        setEditingId(id);
        setEditText(text);
    };

    // Сохранение редактирования
    const saveEdit = (id) => {
        if (editText.trim()) {
            setTodos(todos.map(todo =>
                todo.id === id ? { ...todo, text: editText.trim() } : todo
            ));
        }
        setEditingId(null);
        setEditText('');
    };

    // Отмена редактирования
    const cancelEdit = () => {
        setEditingId(null);
        setEditText('');
    };

    // Фильтрация задач
    const filteredTodos = todos.filter(todo => {
        switch (filter) {
            case 'active':
                return !todo.completed;
            case 'completed':
                return todo.completed;
            default:
                return true;
        }
    });

    // Статистика
    const stats = {
        total: todos.length,
        completed: todos.filter(t => t.completed).length,
        active: todos.filter(t => !t.completed).length
    };

    // Обработка нажатия Enter в форме
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    };

    // Обработка нажатия Enter при редактировании
    const handleEditKeyPress = (e, id) => {
        if (e.key === 'Enter') {
            saveEdit(id);
        } else if (e.key === 'Escape') {
            cancelEdit();
        }
    };

    return (
        <div className="app">
            {/* Header */}
            <header className="header">
                <div className="logo">
                    <h1>Проект Чеклист</h1>
                    <span>Лабораторная работа 1</span>
                </div>
                <div className="user-info">
                    <span>Добро пожаловать!</span>
                    <div className="avatar">Ю</div>
                </div>
            </header>

            {/* Main Content */}
            <main className="main-content">
                <div className="container">
                    {/* Sidebar */}
                    <aside className="sidebar">
                        <div className="filter-section">
                            <h3>📊 Фильтры</h3>
                            <ul className="filter-list">
                                {[
                                    { key: 'all', label: 'Все задачи', count: stats.total },
                                    { key: 'active', label: 'Активные', count: stats.active },
                                    { key: 'completed', label: 'Выполненные', count: stats.completed }
                                ].map(item => (
                                    <li
                                        key={item.key}
                                        className={`filter-item ${filter === item.key ? 'active' : ''}`}
                                        onClick={() => setFilter(item.key)}
                                    >
                                        {item.label} ({item.count})
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="stats-section">
                            <h3>📈 Статистика</h3>
                            <div className="stats-card">
                                <div className="stat-item">
                                    <span>Всего задач:</span>
                                    <strong>{stats.total}</strong>
                                </div>
                                <div className="stat-item">
                                    <span style={{ color: '#27ae60' }}>Выполнено:</span>
                                    <strong style={{ color: '#27ae60' }}>{stats.completed}</strong>
                                </div>
                                <div className="stat-item">
                                    <span style={{ color: '#e74c3c' }}>Активных:</span>
                                    <strong style={{ color: '#e74c3c' }}>{stats.active}</strong>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Content */}
                    <section className="content">
                        {/* Форма добавления */}
                        <form
                            className="add-form"
                            onSubmit={(e) => {
                                e.preventDefault();
                                addTodo();
                            }}
                        >
                            <input
                                type="text"
                                className="add-input"
                                placeholder="Добавьте новую задачу..."
                                value={newTodoText}
                                onChange={(e) => setNewTodoText(e.target.value)}
                                onKeyPress={handleKeyPress}
                            />
                            <button type="submit" className="add-button">
                                Добавить
                            </button>
                        </form>

                        {/* Список задач */}
                        <div className="todos-list">
                            {filteredTodos.length === 0 ? (
                                <div className="empty-state">
                                    <h3>🎉 Отличная работа!</h3>
                                    <p>Нет задач для отображения</p>
                                </div>
                            ) : (
                                filteredTodos.map(todo => (
                                    <div key={todo.id} className="todo-item">
                                        <input
                                            type="checkbox"
                                            className="todo-checkbox"
                                            checked={todo.completed}
                                            onChange={() => toggleTodo(todo.id)}
                                        />

                                        {editingId === todo.id ? (
                                            <input
                                                type="text"
                                                className="edit-input"
                                                value={editText}
                                                onChange={(e) => setEditText(e.target.value)}
                                                onBlur={() => saveEdit(todo.id)}
                                                onKeyPress={(e) => handleEditKeyPress(e, todo.id)}
                                                autoFocus
                                            />
                                        ) : (
                                            <span
                                                className={`todo-text ${todo.completed ? 'completed' : ''}`}
                                                onDoubleClick={() => startEditing(todo.id, todo.text)}
                                            >
                                                {todo.text}
                                            </span>
                                        )}

                                        <div className="todo-actions">
                                            {editingId !== todo.id && (
                                                <button
                                                    className="edit-button"
                                                    onClick={() => startEditing(todo.id, todo.text)}
                                                >
                                                    ✏️
                                                </button>
                                            )}
                                            <button
                                                className="delete-button"
                                                onClick={() => deleteTodo(todo.id)}
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>
                </div>
            </main>

            {/* Footer */}
            <footer className="footer">
                <p>© 2025 Проект Чеклист Маслова Ю.Д. РИЗ-330938у 5 семестр</p>
                <p>Web-технологии React</p>
            </footer>
        </div>
    );
}

export default App;