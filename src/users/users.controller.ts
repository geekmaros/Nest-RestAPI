import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';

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

  // // we moved the /interns before the /users/:id so that it doesnt read it users/:id as interns
  // @Get('interns')
  // getAllInterns() {
  //   return [{ id: 1, name: 'John' }];
  // }

  @Get(':id') //Get /users/:id
  findOne(@Param('id') id: string) {
    //we used a unary plus to convert the string to a number of the id parameter
    // we can also use parseInt
    return this.userService.findOne(+id);
  }

  @Post()
  create(
    @Body()
    user: {
      name: string;
      email: string;
      role: 'INTERN' | 'ENGINEER' | 'ADMIN';
    },
  ) {
    return this.userService.create(user);
  }

  @Patch(':id') //Get /users/:id
  update(
    @Param('id') id: string,
    @Body()
    userUpdate: {
      name?: string;
      email?: string;
      role?: 'INTERN' | 'ENGINEER' | 'ADMIN';
    },
  ) {
    return this.userService.update(+id, userUpdate);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.userService.delete(+id);
  }
}
