/**
 * Todo type definitions for the todo application
 * Defines the core data structures used throughout the app
 */

/**
 * Core Todo interface representing a single todo item
 */
export interface Todo {
  /** Unique identifier for the todo item */
  id: string;
  
  /** The text content of the todo */
  text: string;
  
  /** Whether the todo is completed or not */
  completed: boolean;
  
  /** Timestamp when the todo was created */
  createdAt: Date;
  
  /** Optional timestamp when the todo was completed */
  completedAt?: Date;
  
  /** Optional priority level for the todo */
  priority?: TodoPriority;
  
  /** Optional category or tag for the todo */
  category?: string;
}

/**
 * Priority levels for todos
 */
export type TodoPriority = 'low' | 'medium' | 'high';

/**
 * Filter options for displaying todos
 */
export type TodoFilter = 'all' | 'active' | 'completed';

/**
 * Sort options for todo list
 */
export type TodoSort = 'created' | 'alphabetical' | 'priority' | 'completed';

/**
 * Todo statistics interface
 */
export interface TodoStats {
  /** Total number of todos */
  total: number;
  
  /** Number of completed todos */
  completed: number;
  
  /** Number of active (incomplete) todos */
  active: number;
  
  /** Completion percentage */
  completionRate: number;
}

/**
 * Todo form data interface for creating/editing todos
 */
export interface TodoFormData {
  /** The todo text */
  text: string;
  
  /** Optional priority */
  priority?: TodoPriority;
  
  /** Optional category */
  category?: string;
}

/**
 * Todo validation result
 */
export interface TodoValidation {
  /** Whether the todo data is valid */
  isValid: boolean;
  
  /** Error message if validation fails */
  error?: string;
}

/**
 * Todo action types for state management
 */
export type TodoAction = 
  | { type: 'ADD_TODO'; payload: Todo }
  | { type: 'TOGGLE_TODO'; payload: string }
  | { type: 'DELETE_TODO'; payload: string }
  | { type: 'UPDATE_TODO'; payload: { id: string; updates: Partial<Todo> } }
  | { type: 'CLEAR_COMPLETED' }
  | { type: 'SET_TODOS'; payload: Todo[] }
  | { type: 'SET_FILTER'; payload: TodoFilter }
  | { type: 'SET_SORT'; payload: TodoSort };

/**
 * Todo state interface for context/reducer
 */
export interface TodoState {
  /** Array of all todos */
  todos: Todo[];
  
  /** Current filter applied */
  filter: TodoFilter;
  
  /** Current sort order */
  sort: TodoSort;
  
  /** Loading state */
  isLoading: boolean;
  
  /** Error state */
  error: string | null;
}

/**
 * Todo context value interface
 */
export interface TodoContextValue extends TodoState {
  /** Add a new todo */
  addTodo: (todoData: TodoFormData) => void;
  
  /** Toggle todo completion status */
  toggleTodo: (id: string) => void;
  
  /** Delete a todo */
  deleteTodo: (id: string) => void;
  
  /** Update a todo */
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  
  /** Clear all completed todos */
  clearCompleted: () => void;
  
  /** Set the current filter */
  setFilter: (filter: TodoFilter) => void;
  
  /** Set the current sort order */
  setSort: (sort: TodoSort) => void;
  
  /** Get filtered and sorted todos */
  getFilteredTodos: () => Todo[];
  
  /** Get todo statistics */
  getStats: () => TodoStats;
}

/**
 * Local storage data structure
 */
export interface TodoStorageData {
  /** Array of todos */
  todos: Todo[];
  
  /** Last updated timestamp */
  lastUpdated: string;
  
  /** Version for migration purposes */
  version: string;
}

/**
 * Todo export/import data structure
 */
export interface TodoExportData {
  /** Array of todos */
  todos: Todo[];
  
  /** Export metadata */
  metadata: {
    exportedAt: string;
    version: string;
    totalCount: number;
  };
}