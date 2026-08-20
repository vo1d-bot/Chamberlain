import {
  getKanbanBoard,
  addColumn,
  updateColumn,
  deleteColumn,
  addTask,
  updateTask,
  deleteTask,
  moveTask,
  formatTimeStamp,
} from "./data.js";

// DOM References
const columnContainer = document.querySelector(".kb-col-container");
const columnTemplate = document.querySelector("#kanban-column");
const emptyTaskTemplate = document.querySelector("#empty-task");
const taskCardTemplate = document.querySelector("#task-card");

const addColumnBtn = document.querySelector("#add-column-button");
const inputFieldWrapper = document.querySelector(".inp-column");
const columnNameInput = document.querySelector("#inp-col-title");
const titleError = document.querySelector(".title_error");

// Popover DOM Elements
const colPopover = document.querySelector("#col-options-popover");
const taskPopover = document.querySelector("#task-options-popover");
// Active Context Trackers
let activeColumnId = null;
let activeTaskId = null;

// Track item being dragged across columns
let draggedTaskId = null;

// ==========================================
// 1. Column Creation Form Controls
// ==========================================
function openColumnInput() {
  inputFieldWrapper.classList.remove("hidden");
  inputFieldWrapper.dataset.state = "active";
  columnNameInput.value = "";
  columnNameInput.focus();
  columnNameInput.select();
  addColumnBtn.classList.add("hidden");
}
function closeColumnInput() {
  titleError.classList.add("hidden");
  inputFieldWrapper.classList.add("hidden");
  inputFieldWrapper.dataset.state = "hidden";
  addColumnBtn.classList.remove("hidden");
  columnNameInput.value = "";
}
function handleAddColumnSubmit() {
  const name = columnNameInput.value.trim();
  if (!name) {
    titleError.classList.remove("hidden");
    return;
  }
  addColumn(name);
  closeColumnInput();
  render();
}
addColumnBtn.addEventListener("click", openColumnInput);
columnNameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleAddColumnSubmit();
  if (e.key === "Escape") closeColumnInput();
});
// ==========================================
// 2. Global Event Delegation (Clicks & Edits)
// ==========================================

columnContainer.addEventListener("click", (e) => {
  const columnEl = e.target.closest(".kb-column");
  const taskEl = e.target.closest(".kb-task");

  // Add Task
  if (e.target.closest(".add-task-btn")) {
    const colId = columnEl.dataset.uuid;
    addTask(colId, "New Task", "");
    render();
    return;
  }

  // Toggle Task Completed Style
  if (e.target.classList.contains("kb-task-status")) {
    if (taskEl) {
      taskEl.classList.toggle("task-complete");
    }
  }
});

// Auto-save edited Task Title / Details on blur/change
columnContainer.addEventListener("change", (e) => {
  const columnEl = e.target.closest(".kb-column");
  const taskEl = e.target.closest(".kb-task");

  if (columnEl && taskEl) {
    const colId = columnEl.dataset.uuid;
    const taskId = taskEl.dataset.uuid;
    const title = taskEl.querySelector(".task-title").value;
    const details = taskEl.querySelector(".task-details").value;

    updateTask(colId, taskId, title, details);
  } else if (columnEl && e.target.classList.contains("kb-col-title")) {
    const colId = columnEl.dataset.uuid;
    updateColumn(colId, e.target.value);
  }
});

// Enable inline editing when user clicks title or details inputs
columnContainer.addEventListener("click", (e) => {
  if (
    e.target.classList.contains("task-title") ||
    e.target.classList.contains("task-details") ||
    e.target.classList.contains("kb-col-title")
  ) {
    e.target.focus();
    e.target.select();
  }
});

// Helper: Position Popover near the trigger button
function positionPopover(popover, triggerEl) {
  const rect = triggerEl.getBoundingClientRect();
  popover.style.position = "fixed";
  popover.style.top = `${rect.bottom + 6}px`;
  popover.style.left = `${Math.min(rect.left, window.innerWidth - 160)}px`; // Keep within viewport
}

// Global Click Handler for Menu Triggers
columnContainer.addEventListener("click", (e) => {
  // 1. Column Utility Button Clicked
  const colBtn = e.target.closest(".col-utility-btn");
  if (colBtn) {
    const columnEl = colBtn.closest(".kb-column");
    activeColumnId = columnEl.dataset.uuid;
    positionPopover(colPopover, colBtn);
    colPopover.showPopover();
    return;
  }

  // 2. Task Utility Button Clicked
  const taskBtn = e.target.closest(".kb-task-btn");
  if (taskBtn) {
    const columnEl = taskBtn.closest(".kb-column");
    const taskEl = taskBtn.closest(".kb-task");
    activeColumnId = columnEl.dataset.uuid;
    activeTaskId = taskEl.dataset.uuid;
    positionPopover(taskPopover, taskBtn);
    taskPopover.showPopover();
    return;
  }
});

// Column Popover Actions
colPopover.addEventListener("click", (e) => {
  const action = e.target.dataset.action;
  if (!action || !activeColumnId) return;

  if (action === "delete-col") {
    deleteColumn(activeColumnId);
    render();
  } else if (action === "rename-col") {
    const colHeaderInput = document
      .querySelector(`[data-uuid="${activeColumnId}"]`)
      ?.querySelector(".kb-col-title");
    colHeaderInput?.focus();
    colHeaderInput?.select();
  }

  colPopover.hidePopover();
});

// Task Popover Actions
taskPopover.addEventListener("click", (e) => {
  const action = e.target.dataset.action;
  if (!action || !activeTaskId || !activeColumnId) return;

  if (action === "delete-task") {
    deleteTask(activeColumnId, activeTaskId);
    render();
  } else if (action === "edit-task") {
    const taskTitle = document
      .querySelector(`[data-uuid="${activeTaskId}"]`)
      ?.querySelector(".task-title");
    taskTitle?.focus();
    taskTitle?.select();
  }

  taskPopover.hidePopover();
});
// ==========================================
// 3. Drag & Drop Event Handlers
// ==========================================

columnContainer.addEventListener("dragstart", (e) => {
  const taskEl = e.target.closest(".kb-task");
  if (!taskEl) return;

  draggedTaskId = taskEl.dataset.uuid;
  taskEl.classList.add("dragging", "opacity-40");
  e.dataTransfer.effectAllowed = "move";
});

columnContainer.addEventListener("dragend", (e) => {
  const taskEl = e.target.closest(".kb-task");
  if (taskEl) {
    taskEl.classList.remove("dragging", "opacity-40");
  }
  draggedTaskId = null;
});

columnContainer.addEventListener("dragover", (e) => {
  e.preventDefault();
  const tasksContainer = e.target.closest(".kb-tasks-container");
  if (!tasksContainer) return;

  const draggingEl = document.querySelector(".dragging");
  if (!draggingEl) return;

  const afterElement = getDragAfterElement(tasksContainer, e.clientY);
  if (afterElement == null) {
    tasksContainer.appendChild(draggingEl);
  } else {
    tasksContainer.insertBefore(draggingEl, afterElement);
  }
});

columnContainer.addEventListener("drop", (e) => {
  e.preventDefault();
  const tasksContainer = e.target.closest(".kb-tasks-container");
  const columnEl = e.target.closest(".kb-column");

  if (!tasksContainer || !columnEl || !draggedTaskId) return;

  const targetColId = columnEl.dataset.uuid;
  const taskElements = [...tasksContainer.querySelectorAll(".kb-task")];
  const targetIndex = taskElements.findIndex(
    (el) => el.dataset.uuid === draggedTaskId,
  );

  if (targetIndex !== -1) {
    moveTask(draggedTaskId, targetColId, targetIndex);
    render();
  }
});

function getDragAfterElement(container, y) {
  const draggableElements = [
    ...container.querySelectorAll(".kb-task:not(.dragging)"),
  ];

  return draggableElements.reduce(
    (closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) {
        return { offset: offset, element: child };
      } else {
        return closest;
      }
    },
    { offset: Number.NEGATIVE_INFINITY },
  ).element;
}
// ==========================================
// 4. Render Logic
// ==========================================

function renderTask(task) {
  const clone = document.importNode(taskCardTemplate.content, true);
  const taskEl = clone.querySelector(".kb-task");

  taskEl.dataset.uuid = task.id;
  taskEl.querySelector(".task-title").value = task.title || "";
  taskEl.querySelector(".task-details").value = task.description || "";

  return clone;
}

function renderColumn(column) {
  const clone = document.importNode(columnTemplate.content, true);
  const columnEl = clone.querySelector(".kb-column");

  columnEl.dataset.uuid = column.id;
  columnEl.querySelector(".kb-col-title").value = column.columnName;

  const tasksContainer = columnEl.querySelector(".kb-tasks-container");

  if (column.tasks.length === 0) {
    const emptyClone = document.importNode(emptyTaskTemplate.content, true);
    tasksContainer.appendChild(emptyClone);
  } else {
    column.tasks.forEach((task) => {
      tasksContainer.appendChild(renderTask(task));
    });
  }

  columnContainer.appendChild(clone);
}

function render() {
  const board = getKanbanBoard();
  columnContainer.innerHTML = "";

  board.columns.forEach((column) => {
    renderColumn(column);
  });
}

render();
