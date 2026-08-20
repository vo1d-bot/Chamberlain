export const DEBUG = false;
// ========== Storage ==========

const DATA_KEY = "KANBAN_DATA";

const DEFAULT_BOARD = {
  columns: [
    {
      id: crypto.randomUUID(),
      columnName: "To Do",
      tasks: [],
    },
    {
      id: crypto.randomUUID(),
      columnName: "In Progress",
      tasks: [],
    },
    {
      id: crypto.randomUUID(),
      columnName: "Completed",
      tasks: [],
    },
  ],
};

function getData() {
  try {
    const storedData = localStorage.getItem(DATA_KEY);

    if (!storedData) {
      return structuredClone(DEFAULT_BOARD);
    }

    return JSON.parse(storedData);
  } catch (error) {
    console.error("Error reading or parsing localStorage data:", error);
    return structuredClone(DEFAULT_BOARD);
  }
}

function saveData() {
  try {
    localStorage.setItem(DATA_KEY, JSON.stringify(KanbanBoard));
  } catch (error) {
    console.error("Error saving data to localStorage:", error);
  }
}

const KanbanBoard = getData();

if (!localStorage.getItem(DATA_KEY)) {
  saveData();
}
// ========== Data helper ==========
function getID() {
  return crypto.randomUUID();
}
function getTimeStamp() {
  return new Date().toISOString();
}
export function formatTimeStamp(timestamp) {
  return new Date(timestamp).toLocaleString("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function getColumnIndexByID(columnID) {
  return KanbanBoard.columns.findIndex((column) => column.id === columnID);
}

function getTaskIndexByID(columnIndex, taskID) {
  return KanbanBoard.columns[columnIndex].tasks.findIndex(
    (task) => task.id === taskID,
  );
}

export function getKanbanBoard() {
  return KanbanBoard;
}
// ============== CRUD ====================
export function addColumn(columnName) {
  const column = {
    id: getID(),
    columnName: columnName,
    tasks: [],
  };

  KanbanBoard.columns.push(column);
  saveData();
}
export function updateColumn(columnID, columnName) {
  const index = getColumnIndexByID(columnID);
  if (index !== -1) {
    KanbanBoard.columns[index].columnName = columnName;
  }
  saveData();
}
export function deleteColumn(columnID) {
  const index = getColumnIndexByID(columnID);
  if (index !== -1) {
    KanbanBoard.columns.splice(index, 1);
  }
  saveData();
}

export function addTask(columnID, title, description) {
  //   get column index
  const index = getColumnIndexByID(columnID);

  if (index !== -1) {
    const task = {
      id: getID(),
      title: title,
      description: description,
      created: getTimeStamp(),
    };

    KanbanBoard.columns[index].tasks.push(task);
    saveData();
  }
}
export function updateTask(columnID, taskID, title, description) {
  const colIndex = getColumnIndexByID(columnID);

  if (colIndex !== -1) {
    const taskIndex = getTaskIndexByID(colIndex, taskID);

    if (taskIndex !== -1) {
      KanbanBoard.columns[colIndex].tasks[taskIndex].title = title;
      KanbanBoard.columns[colIndex].tasks[taskIndex].description = description;
      saveData();
    }
  }
}
export function deleteTask(columnID, taskID) {
  const colIndex = getColumnIndexByID(columnID);

  if (colIndex !== -1) {
    const taskIndex = getTaskIndexByID(colIndex, taskID);

    if (taskIndex !== -1) {
      KanbanBoard.columns[colIndex].tasks.splice(taskIndex, 1);
      saveData();
    }
  }
}

export function moveTask(taskId, targetColumnId, targetIndex) {
  let foundTask = null;

  // Step 1: Find the task and remove it from its current column
  for (const column of KanbanBoard.columns) {
    const taskIndex = column.tasks.findIndex((task) => task.id === taskId);

    if (taskIndex !== -1) {
      // Remove the 1 task from the array and save reference to it
      foundTask = column.tasks.splice(taskIndex, 1)[0];
      break;
    }
  }

  // Step 2: If the task wasn't found, exit early
  if (!foundTask) return;

  // Step 3: Find the destination column
  const targetColumn = KanbanBoard.columns.find(
    (column) => column.id === targetColumnId,
  );

  // Step 4: Insert the task into its new position and save
  if (targetColumn) {
    targetColumn.tasks.splice(targetIndex, 0, foundTask);
    saveData();
  }
}
