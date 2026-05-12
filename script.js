// Создаём множество и добавляем начальные значения
const mySet = new Set(['JavaScript', 'HTML', 'CSS']);

// Получаем элементы DOM
const valueInput = document.querySelector('.value-input');
const addButton = document.querySelector('.add-button');
const setSizeElement = document.getElementById('set-size');
const setListElement = document.getElementById('set-list');

// Функция для обновления отображения множества на странице
function update() {
    // Обновляем количество элементов
    setSizeElement.textContent = mySet.size;
    
    // Очищаем список перед обновлением
    setListElement.innerHTML = '';
    
    // Если множество пустое, показываем сообщение
    if (mySet.size === 0) {
        const emptyItem = document.createElement('li');
        emptyItem.className = 'empty-message';
        emptyItem.textContent = 'Множество пустое';
        setListElement.appendChild(emptyItem);
        return;
    }
    
    // Перебираем элементы множества и добавляем их в список
    mySet.forEach(item => {
        const listItem = document.createElement('li');
        listItem.className = 'set-item';
        listItem.textContent = item;
        setListElement.appendChild(listItem);
    });
}

// Обработчик клика по кнопке
addButton.addEventListener('click', function() {
    const value = valueInput.value.trim();
    
    // Проверяем, что поле не пустое
    if (value) {
        // Добавляем значение во множество (если оно ещё не существует)
        mySet.add(value);
        
        // Очищаем поле ввода
        valueInput.value = '';
        
        // Обновляем отображение
        update();
        
        // Устанавливаем фокус на поле ввода для удобства
        valueInput.focus();
    } else {
        alert('Пожалуйста, введите значение!');
    }
});

// Инициализируем отображение при загрузке страницы
update();