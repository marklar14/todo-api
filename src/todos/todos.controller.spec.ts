import { Test, TestingModule } from '@nestjs/testing';
import { TodosController } from './todos.controller';
import { TodosService } from './todos.service';

describe('TodosController', () => {
  let controller: TodosController;
  let todosService: jest.Mocked<TodosService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TodosController],
      providers: [
        {
          provide: TodosService,
          useValue: {
            findAll: jest.fn(),
            findById: jest.fn(),
            createTodo: jest.fn(),
            updateTodo: jest.fn(),
            deleteTodo: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<TodosController>(TodosController);
    todosService = module.get<TodosService>(
      TodosService,
    ) as jest.Mocked<TodosService>;
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should list all todos', () => {
    const todos = [
      { id: '1', title: 'Todo 1', completed: false, createdAt: new Date() },
    ];
    todosService.findAll.mockReturnValue(todos);
    const result = controller.getAllTodos('all');
    expect(result.todos).toEqual(todos);
    expect(todosService.findAll).toHaveBeenCalledWith('all');
  });

  it('should return todo by id', () => {
    const todo = {
      id: '1',
      title: 'Todo 1',
      completed: false,
      createdAt: new Date(),
    };
    todosService.findById.mockReturnValue(todo);
    const result = controller.getTodoById('1');
    expect(result).toEqual(todo);
    expect(todosService.findById).toHaveBeenCalledWith('1');
  });

  it('should create todo', () => {
    const todo = {
      id: '1',
      title: 'Todo 1',
      completed: false,
      createdAt: new Date(),
    };
    todosService.createTodo.mockReturnValue(todo);
    const result = controller.createTodo({ title: 'Todo 1' });
    expect(result).toEqual(todo);
    expect(todosService.createTodo).toHaveBeenCalledWith({ title: 'Todo 1' });
  });

  it('should update todo', () => {
    const todo = {
      id: '1',
      title: 'Todo 1',
      completed: false,
      createdAt: new Date(),
    };
    todosService.updateTodo.mockReturnValue(todo);
    const result = controller.updateTodo('1', { title: 'Todo 1' });
    expect(result).toEqual(todo);
    expect(todosService.updateTodo).toHaveBeenCalledWith('1', {
      title: 'Todo 1',
    });
  });

  it('should delete todo', () => {
    todosService.deleteTodo.mockReturnValue(void 0);
    controller.deleteTodo('1');
    expect(todosService.deleteTodo).toHaveBeenCalledWith('1');
  });
});
