import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  ValidationPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto, ListResponseDto } from './dto/user-response.dto';
import { plainToClass } from 'class-transformer';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({
    status: 201,
    description: 'User created successfully',
    schema: {
      type: 'object',
      properties: {
        data: {
          $ref: '#/components/schemas/UserResponseDto',
        },
      },
    },
  })
  @ApiResponse({ status: 409, description: 'Email already exists' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  async create(
    @Body()
    createUserDto: CreateUserDto,
  ): Promise<{ data: UserResponseDto }> {
    const user = await this.usersService.create(createUserDto);
    return { data: plainToClass(UserResponseDto, user) };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiParam({ name: 'id', description: 'User ID', type: 'number' })
  @ApiResponse({
    status: 200,
    description: 'User found',
    schema: {
      type: 'object',
      properties: {
        data: {
          $ref: '#/components/schemas/UserResponseDto',
        },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'User not found' })
  async findById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<{ data: UserResponseDto }> {
    const user = await this.usersService.findById(id);
    return { data: plainToClass(UserResponseDto, user) };
  }

  @Get()
  @ApiOperation({ summary: 'List users with pagination' })
  @ApiQuery({
    name: 'page',
    required: false,
    type: 'number',
    description: 'Page number',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: 'number',
    description: 'Items per page',
  })
  @ApiQuery({
    name: 'status',
    required: false,
    type: 'string',
    description: 'Filter by status',
  })
  @ApiResponse({
    status: 200,
    description: 'Users retrieved successfully',
    schema: {
      $ref: '#/components/schemas/ListResponseDto',
    },
  })
  async findAll(
    @Query('page', new ParseIntPipe(), new ValidationPipe({ transform: true }))
    page: number = 1,
    @Query('limit', new ParseIntPipe(), new ValidationPipe({ transform: true }))
    limit: number = 10,
    @Query('status') status?: string,
  ): Promise<ListResponseDto> {
    if (page < 1) page = 1;
    if (limit < 1) limit = 10;
    if (limit > 100) limit = 100;

    const result = await this.usersService.findAll(page, limit, status);
    return {
      data: plainToClass(UserResponseDto, result.users),
      meta: {
        total: result.total,
        page: result.page,
        limit: result.limit,
      },
    };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update user' })
  @ApiParam({ name: 'id', description: 'User ID', type: 'number' })
  @ApiResponse({
    status: 200,
    description: 'User updated successfully',
    schema: {
      type: 'object',
      properties: {
        data: {
          $ref: '#/components/schemas/UserResponseDto',
        },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 409, description: 'Email already exists' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<{ data: UserResponseDto }> {
    const user = await this.usersService.update(id, updateUserDto);
    return { data: plainToClass(UserResponseDto, user) };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete user' })
  @ApiParam({ name: 'id', description: 'User ID', type: 'number' })
  @ApiResponse({ status: 204, description: 'User deleted successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.usersService.delete(id);
  }
}
