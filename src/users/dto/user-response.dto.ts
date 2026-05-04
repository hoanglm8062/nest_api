import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty({
    description: 'User unique identifier',
    example: 1,
    type: 'number',
  })
  @Expose()
  id: number;

  @ApiProperty({
    description: 'User email address',
    example: 'user@example.com',
    type: 'string',
    format: 'email',
  })
  @Expose()
  email: string;

  @ApiProperty({
    description: 'User full name',
    example: 'John Doe',
    type: 'string',
  })
  @Expose()
  name: string;

  @ApiProperty({
    description: 'User account status',
    example: 'active',
    enum: ['active', 'inactive'],
    type: 'string',
  })
  @Expose()
  status: string;

  @ApiProperty({
    description: 'User account creation timestamp',
    example: '2023-01-01T00:00:00.000Z',
    type: 'string',
    format: 'date-time',
  })
  @Expose()
  createdAt: string;

  @ApiProperty({
    description: 'User account last update timestamp',
    example: '2023-01-01T00:00:00.000Z',
    type: 'string',
    format: 'date-time',
  })
  @Expose()
  updatedAt: string;
}

export class ListResponseDto {
  @ApiProperty({
    description: 'Array of users',
    type: 'array',
    items: { $ref: '#/components/schemas/UserResponseDto' },
  })
  @Expose()
  data: UserResponseDto[];

  @ApiProperty({
    description: 'Pagination metadata',
    type: 'object',
    properties: {
      total: {
        type: 'number',
        description: 'Total number of users',
        example: 100,
      },
      page: {
        type: 'number',
        description: 'Current page number',
        example: 1,
      },
      limit: {
        type: 'number',
        description: 'Number of items per page',
        example: 10,
      },
    },
  })
  @Expose()
  meta: {
    total: number;
    page: number;
    limit: number;
  };
}
