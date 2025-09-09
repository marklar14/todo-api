import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { TodosService } from './todos.service';
import type { Filter, Todo } from './todo.model';
import { TodosResponseDto } from './dto/todos-response.dto';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Controller('todos')
export class TodosController {
  constructor(private todosService: TodosService) {}

  @Get()
  getAllTodos(@Query('filter') filter: Filter): TodosResponseDto {
    const todos = this.todosService.findAll(filter);
    return new TodosResponseDto(todos);
  }

  @Get(':id')
  getTodoById(@Param('id') id: string): Todo {
    return this.todosService.findById(id);
  }

  @Post()
  createTodo(@Body() createTodoDto: CreateTodoDto): Todo {
    return this.todosService.createTodo(createTodoDto);
  }

  @Put(':id')
  updateTodo(
    @Param('id') id: string,
    @Body() updateTodoDto: UpdateTodoDto,
  ): Todo {
    return this.todosService.updateTodo(id, updateTodoDto);
  }

  @Delete(':id')
  deleteTodo(@Param('id') id: string): void {
    return this.todosService.deleteTodo(id);
  }
}
