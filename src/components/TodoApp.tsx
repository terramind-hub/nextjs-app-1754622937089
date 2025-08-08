'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus } from 'lucide-react';
import TodoItem from '@/components/TodoItem';
import { useTodos } from '@/hooks/useTodos';

export default function TodoApp() {
  const [inputValue, setInputValue] = useState('');
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addTodo(inputValue.trim());
      setInputValue('');
    }
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="todo-container">
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="todo-header">
          <CardTitle className="todo-title">Todo App</CardTitle>
          <p className="todo-subtitle">Stay organized and get things done</p>
          <div className="flex gap-2 mt-4">
            <Badge variant="secondary">
              Total: {totalCount}
            </Badge>
            <Badge variant="default">
              Completed: {completedCount}
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Add Todo Form */}
          <form onSubmit={handleSubmit} className="todo-form">
            <div className="flex gap-2">
              <Input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="What needs to be done?"
                className="todo-input flex-1"
              />
              <Button 
                type="submit" 
                disabled={!inputValue.trim()}
                className="shrink-0"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add
              </Button>
            </div>
          </form>

          {/* Todo List */}
          <div className="todo-list">
            {todos.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p>No todos yet. Add one above to get started!</p>
              </div>
            ) : (
              <div className="space-y-2">
                {todos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Progress Summary */}
          {totalCount > 0 && (
            <div className="pt-4 border-t">
              <div className="flex justify-between items-center text-sm text-muted-foreground">
                <span>
                  {completedCount === totalCount 
                    ? "🎉 All tasks completed!" 
                    : `${totalCount - completedCount} remaining`
                  }
                </span>
                <span>
                  {Math.round((completedCount / totalCount) * 100)}% complete
                </span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2 mt-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(completedCount / totalCount) * 100}%` }}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}