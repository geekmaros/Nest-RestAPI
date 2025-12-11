import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  ParseIntPipe,
  ValidationPipe,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  // the line below is a dependency injection of the UsersService
  constructor(private readonly userService: UsersService) {}
  /*
  GET /users
  GET /users/:id/
  POST /users
  PATCH /users/:id
  DELETE /users/:id

  */
  @Get() //Get /users or /users?role=value
  findAll(@Query('role') role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
    return this.userService.findAll(role);
  }

  // // we moved the /interns before the /users/:id so that it doesn't read it users/:id as interns
  // @Get('interns')
  // getAllInterns() {
  //   return [{ id: 1, name: 'John' }];
  // }

  @Get(':id') //Get /users/:id

  //we used the Pipe ParseIntPipe to convert the string to a number (Transforming the request parameter)
  findOne(@Param('id', ParseIntPipe) id: number) {
    //we used a unary plus to convert the string to a number of the id parameters,
    // we can also use parseInt
    return this.userService.findOne(id);
  }

  @Post()
  create(
    @Body(ValidationPipe)
    createUserDto: CreateUserDto,
  ) {
    return this.userService.create(createUserDto);
  }

  @Patch(':id') //Get /users/:id
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe)
    updateUserDto: UpdateUserDto,
  ) {
    return this.userService.update(id, updateUserDto);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.userService.delete(id);
  }
}
