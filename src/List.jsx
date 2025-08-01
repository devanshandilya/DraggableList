// src/DraggableList.js
import React, { useState, useRef } from 'react';
import './App.css';

// The initial list is now empty, so users can start fresh.
const initialItems = [];

function List() {
  const [items, setItems] = useState(initialItems);

  // Refs for drag-and-drop functionality
  const dragItem = useRef(null);
  const dragOverItem = useRef(null);

  // Function to handle text changes in the input fields
  const handleTextChange = (e, index) => {
    const newText = e.target.value;
    const newItems = [...items];
    newItems[index].text = newText;
    setItems(newItems);
  };

  // Function to add a new empty item to the list
  const handleAddItem = () => {
    const newItem = {
      // Using Date.now() ensures a unique ID
      id: Date.now(),
      text: ''
    };
    setItems([...items, newItem]);
  };

  // --- Drag and Drop Handlers (Unchanged) ---

  const handleDragStart = (e, index) => {
    dragItem.current = index;
    e.currentTarget.classList.add('dragging');
  };

  const handleDragEnter = (e, index) => {
    dragOverItem.current = index;
  };

  const handleDrop = () => {
    const newItems = [...items];
    const draggedItemContent = newItems.splice(dragItem.current, 1)[0];
    newItems.splice(dragOverItem.current, 0, draggedItemContent);

    dragItem.current = null;
    dragOverItem.current = null;

    setItems(newItems);
  };

  const handleDragEnd = (e) => {
    e.currentTarget.classList.remove('dragging');
  };

  return (
    <div className="list-container">
      <h1>Draggable List</h1>
      <button onClick={handleAddItem} className="add-btn">Add Item</button>
      <ul>
        {items.map((item, index) => (
          <li
            key={item.id}
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragEnter={(e) => handleDragEnter(e, index)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onDragEnd={handleDragEnd}
          >
            {/* The text is now an editable input field */}
            <input
              type="text"
              value={item.text}
              onChange={(e) => handleTextChange(e, index)}
              placeholder="Enter text..."
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default List;