/**
 * EN: Advanced logic for the To-Do List application, including local storage, filtering, and touch-based drag-and-drop.
 * PL: Zaawansowana logika dla aplikacji Lista Zadań, w tym zapis w localStorage, filtrowanie i przeciąganie dotykiem.
 */

let todoT, showTodoConfirmationModal;

// --- State Variables ---
// --- Zmienne Stanu ---
let todos = [];
let currentFilter = 'all';

// --- Drag & Drop State ---
// --- Stan Przeciągania i Upuszczania ---
let draggedItem = null;

// --- Touch Gesture State ---
// --- Stan Gestów Dotykowych ---
let longPressTimer = null;
let isDragging = false;

// --- DOM Element Caching ---
// --- Cache'owanie Elementów DOM ---
let todoList, todoForm, todoInput, todoFooter, todoCounter, clearCompletedBtn, todoFilters;

/**
 * EN: Saves the current 'todos' array to local storage.
 * PL: Zapisuje bieżącą tablicę 'todos' do localStorage.
 */
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

/**
 * EN: Renders the list of to-do items based on the current filter.
 * PL: Renderuje listę zadań na podstawie bieżącego filtra.
 */
function renderTodos() {
    const scrollTop = todoList.scrollTop; // EN: Save scroll position to prevent jumps. / PL: Zapisz pozycję przewijania, aby uniknąć przeskoków.
    todoList.innerHTML = '';
    const filteredTodos = getFilteredTodos();
    filteredTodos.forEach(todo => {
        const todoElement = createTodoElement(todo);
        todoList.appendChild(todoElement);
    });
    updateFooter();
    todoList.scrollTop = scrollTop; // EN: Restore scroll position. / PL: Przywróć pozycję przewijania.
}

/**
 * EN: Creates an HTML element for a single to-do item.
 * PL: Tworzy element HTML dla pojedynczego zadania.
 * @param {object} todo - The to-do object.
 * @returns {HTMLLIElement} - The created list item element.
 */
function createTodoElement(todo) {
    const li = document.createElement('li');
    li.className = `todo-app__item ${todo.completed ? 'todo-app__item--completed' : ''}`;
    li.dataset.id = todo.id;
    li.innerHTML = `
        <div class="todo-app__view">
            <div class="todo-app__drag-handle" aria-label="Drag to reorder">⠿</div>
            <span class="todo-app__text">${todo.text}</span>
            <button class="todo-app__delete-btn" aria-label="Delete task">×</button>
        </div>
        <input type="text" class="todo-app__edit-input" value="${todo.text}">
    `;
    return li;
}

/**
 * EN: Updates the footer with the current task count and filter states.
 * PL: Aktualizuje stopkę z bieżącą liczbą zadań i stanami filtrów.
 */
function updateFooter() {
    const activeCount = todos.filter(todo => !todo.completed).length;
    const completedCount = todos.length - activeCount;
    todoCounter.textContent = todoT('todoCounter', { count: activeCount });
    todoFooter.style.display = todos.length > 0 ? 'flex' : 'none';
    clearCompletedBtn.style.display = completedCount > 0 ? 'block' : 'none';
    document.querySelectorAll('.todo-app__filter-btn').forEach(btn => {
        btn.classList.toggle('todo-app__filter-btn--active', btn.dataset.filter === currentFilter);
    });
}

/**
 * EN: Returns a filtered array of to-do items based on the current filter.
 * PL: Zwraca przefiltrowaną tablicę zadań na podstawie bieżącego filtra.
 * @returns {Array<object>} - The filtered array.
 */
function getFilteredTodos() {
    switch (currentFilter) {
        case 'active': return todos.filter(todo => !todo.completed);
        case 'completed': return todos.filter(todo => todo.completed);
        default: return todos;
    }
}

/**
 * EN: Adds a new to-do item to the list.
 * PL: Dodaje nowe zadanie do listy.
 * @param {string} text - The text of the new task.
 */
function addTodo(text) {
    const newTodo = { id: Date.now(), text: text, completed: false };
    todos.push(newTodo);
    saveTodos();
    renderTodos();
}

/**
 * EN: Toggles the completed state of a to-do item.
 * PL: Przełącza stan ukończenia zadania.
 * @param {number} id - The ID of the task to toggle.
 */
function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
    }
}

/**
 * EN: Deletes a to-do item from the list.
 * PL: Usuwa zadanie z listy.
 * @param {number} id - The ID of the task to delete.
 */
function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
}

/**
 * EN: Deletes all completed to-do items after user confirmation.
 * PL: Usuwa wszystkie ukończone zadania po potwierdzeniu przez użytkownika.
 */
function clearCompleted() {
    const completedCount = todos.filter(todo => todo.completed).length;
    if (completedCount === 0) return;
    showTodoConfirmationModal(todoT('todoConfirmClear', { count: completedCount }), () => {
        todos = todos.filter(todo => !todo.completed);
        saveTodos();
        renderTodos();
    });
}

/**
 * EN: Enters editing mode for a specific task.
 * PL: Włącza tryb edycji dla określonego zadania.
 * @param {HTMLLIElement} li - The list item element to edit.
 */
function startEditing(li) {
    if (isDragging) return; // EN: Prevent editing while dragging. / PL: Zapobiegaj edycji podczas przeciągania.
    li.classList.add('todo-app__item--editing');
    const input = li.querySelector('.todo-app__edit-input');
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
}

/**
 * EN: Finishes editing a task and saves the changes.
 * PL: Kończy edycję zadania i zapisuje zmiany.
 * @param {HTMLLIElement} li - The list item element being edited.
 * @param {string} newText - The new text for the task.
 */
function finishEditing(li, newText) {
    const id = parseInt(li.dataset.id, 10);
    const todo = todos.find(t => t.id === id);
    if (todo) {
        if (newText) {
            todo.text = newText;
        } else {
            // EN: If the new text is empty, delete the task.
            // PL: Jeśli nowy tekst jest pusty, usuń zadanie.
            deleteTodo(id);
            return;
        }
    }
    li.classList.remove('todo-app__item--editing');
    saveTodos();
    renderTodos();
}

// --- Drag & Drop Event Handlers (Mouse) ---
// --- Obsługa Zdarzeń Przeciągania i Upuszczania (Mysz) ---

function handleDragStart(e) {
    draggedItem = e.target;
    setTimeout(() => e.target.classList.add('dragging'), 0);
}

function handleDragEnd(e) {
    e.target.classList.remove('dragging');
    draggedItem = null;
    // EN: Update the 'todos' array order based on the new DOM order.
    // PL: Zaktualizuj kolejność w tablicy 'todos' na podstawie nowego porządku w DOM.
    const newOrderIds = [...todoList.children].map(li => parseInt(li.dataset.id));
    todos.sort((a, b) => newOrderIds.indexOf(a.id) - newOrderIds.indexOf(b.id));
    saveTodos();
}

function handleDragOver(e) {
    e.preventDefault();
    const afterElement = getDragAfterElement(todoList, e.clientY);
    if (afterElement == null) {
        todoList.appendChild(draggedItem);
    } else {
        todoList.insertBefore(draggedItem, afterElement);
    }
}

// --- Touch Gesture Handlers (Mobile) ---
// --- Obsługa Gestów Dotykowych (Urządzenia mobilne) ---

function handleTouchStart(e) {
    const target = e.target;
    const li = target.closest('.todo-app__item');
    if (!li) return;

    if (target.closest('.todo-app__drag-handle')) {
        // EN: Start touch-based dragging.
        // PL: Rozpocznij przeciąganie dotykowe.
        isDragging = true;
        draggedItem = li;
        draggedItem.classList.add('dragging');
        document.body.style.overflow = 'hidden'; // EN: Prevent page scroll during drag. / PL: Zapobiegnij przewijaniu strony podczas przeciągania.
    } else {
        // EN: Start a timer for long press to enter editing mode.
        // PL: Uruchom stoper dla długiego przytrzymania, aby włączyć tryb edycji.
        longPressTimer = setTimeout(() => {
            startEditing(li);
            longPressTimer = null; 
        }, 500); // 500ms for long press
    }
}

function handleTouchMove(e) {
    // EN: If the user moves their finger, cancel the long press timer.
    // PL: Jeśli użytkownik poruszy palcem, anuluj stoper długiego przytrzymania.
    if (longPressTimer) clearTimeout(longPressTimer);
    
    if (isDragging && draggedItem) {
        e.preventDefault(); // EN: Crucial to prevent page scroll on mobile. / PL: Kluczowe, aby zapobiec przewijaniu strony na mobile.
        const currentY = e.touches[0].clientY;
        const afterElement = getDragAfterElement(todoList, currentY);
        if (afterElement == null) {
            todoList.appendChild(draggedItem);
        } else {
            todoList.insertBefore(draggedItem, afterElement);
        }
    }
}

function handleTouchEnd() {
    // EN: Clear any pending long press timer.
    // PL: Wyczyść ewentualny oczekujący stoper długiego przytrzymania.
    if (longPressTimer) clearTimeout(longPressTimer);
    
    if (isDragging && draggedItem) {
        draggedItem.classList.remove('dragging');
        document.body.style.overflow = ''; // EN: Re-enable page scrolling. / PL: Włącz ponownie przewijanie strony.
        
        const newOrderIds = [...todoList.children].map(li => parseInt(li.dataset.id));
        todos.sort((a, b) => newOrderIds.indexOf(a.id) - newOrderIds.indexOf(b.id));
        saveTodos();
    }
    // EN: Reset dragging state.
    // PL: Zresetuj stan przeciągania.
    isDragging = false;
    draggedItem = null;
}

/**
 * EN: Helper function to determine where to place the dragged item in the list.
 * PL: Funkcja pomocnicza określająca, gdzie umieścić przeciągany element na liście.
 * @param {HTMLElement} container - The list container.
 * @param {number} y - The current y-coordinate of the mouse/finger.
 * @returns {HTMLElement|null} - The element to insert before, or null to append at the end.
 */
function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.todo-app__item:not(.dragging)')];
    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

/**
 * EN: Main initialization function for the To-Do app. Caches DOM elements and attaches all event listeners.
 * PL: Główna funkcja inicjalizująca dla aplikacji Lista Zadań. Cache'uje elementy DOM i podpina wszystkie nasłuchiwacze zdarzeń.
 */
export function initializeTodoApp(dependencies) {
    todoT = dependencies.t;
    showTodoConfirmationModal = dependencies.showConfirmationModal;

    // --- Cache DOM Elements ---
    todoList = document.getElementById('todo-list');
    todoForm = document.getElementById('todo-form');
    todoInput = document.getElementById('todo-input');
    todoFooter = document.getElementById('todo-footer');
    todoCounter = document.getElementById('todo-counter');
    clearCompletedBtn = document.getElementById('clear-completed-btn');
    todoFilters = document.getElementById('todo-filters');

    // --- Load Data and Initial Render ---
    todos = JSON.parse(localStorage.getItem('todos')) || [];
    renderTodos();

    // --- Setup Event Listeners ---
    todoForm.addEventListener('submit', e => {
        e.preventDefault();
        const text = todoInput.value.trim();
        if (text) {
            addTodo(text);
            todoInput.value = '';
        }
    });

    todoList.addEventListener('click', e => {
        if (isDragging) return;
        const target = e.target;
        const li = target.closest('.todo-app__item');
        if (!li) return;
        const id = parseInt(li.dataset.id, 10);

        if (target.classList.contains('todo-app__text') && !li.classList.contains('todo-app__item--editing')) {
             // EN: If a long press was just cancelled, don't toggle. Otherwise, toggle completion.
             // PL: Jeśli długie przytrzymanie zostało właśnie anulowane, nie przełączaj. W przeciwnym razie, przełącz stan ukończenia.
             if (longPressTimer) {
                clearTimeout(longPressTimer);
                longPressTimer = null;
             } else {
                toggleTodo(id);
             }
        } else if (target.classList.contains('todo-app__delete-btn')) {
            deleteTodo(id);
        }
    });

    // EN: Double click for editing on desktop.
    // PL: Podwójne kliknięcie do edycji na desktopie.
    todoList.addEventListener('dblclick', e => {
        const li = e.target.closest('.todo-app__item');
        if (li && !li.classList.contains('todo-app__item--completed')) startEditing(li);
    });

    // EN: Keyboard controls for editing.
    // PL: Obsługa klawiatury podczas edycji.
    todoList.addEventListener('keydown', e => {
        if (e.target.classList.contains('todo-app__edit-input')) {
            if (e.key === 'Enter') finishEditing(e.target.closest('li'), e.target.value.trim());
            else if (e.key === 'Escape') {
                e.target.value = e.target.closest('li').querySelector('.todo-app__text').textContent;
                e.target.closest('li').classList.remove('todo-app__item--editing');
            }
        }
    });
    
    // EN: Save changes when the input field loses focus.
    // PL: Zapisz zmiany, gdy pole edycji straci focus.
    todoList.addEventListener('focusout', e => {
        if (e.target.classList.contains('todo-app__edit-input')) {
            finishEditing(e.target.closest('li'), e.target.value.trim());
        }
    });

    // EN: Filter buttons.
    // PL: Przyciski filtrów.
    todoFilters.addEventListener('click', e => {
        if (e.target.tagName === 'BUTTON') {
            currentFilter = e.target.dataset.filter;
            renderTodos();
        }
    });

    clearCompletedBtn.addEventListener('click', clearCompleted);
    
    // --- Setup Drag & Drop Listeners (Mouse) ---
    // --- Ustawienie Nasłuchiwaczy Drag & Drop (Mysz) ---
    todoList.addEventListener('pointerdown', e => {
        if (e.target.closest('.todo-app__drag-handle')) {
            e.target.closest('.todo-app__item').draggable = true;
        }
    });
    todoList.addEventListener('pointerup', e => {
        if (e.target.closest('.todo-app__drag-handle')) {
            e.target.closest('.todo-app__item').draggable = false;
        }
    });
    todoList.addEventListener('dragstart', handleDragStart);
    todoList.addEventListener('dragend', handleDragEnd);
    todoList.addEventListener('dragover', handleDragOver);

    // --- Setup Touch Gesture Listeners (Mobile) ---
    // --- Ustawienie Nasłuchiwaczy Gestów Dotykowych (Mobile) ---
    todoList.addEventListener('touchstart', handleTouchStart, { passive: true });
    todoList.addEventListener('touchmove', handleTouchMove, { passive: false });
    todoList.addEventListener('touchend', handleTouchEnd);


    return [];
}

