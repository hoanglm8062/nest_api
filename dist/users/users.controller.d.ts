import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto, ListResponseDto } from './dto/user-response.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(createUserDto: CreateUserDto): Promise<{
        data: UserResponseDto;
    }>;
    findById(id: number): Promise<{
        data: UserResponseDto;
    }>;
    findAll(page?: number, limit?: number, status?: string): Promise<ListResponseDto>;
    update(id: number, updateUserDto: UpdateUserDto): Promise<{
        data: UserResponseDto;
    }>;
    delete(id: number): Promise<void>;
}
