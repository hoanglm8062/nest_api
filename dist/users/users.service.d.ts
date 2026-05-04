import { UsersRepository } from './users.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from '../database/entities/user.entity';
export declare class UsersService {
    private readonly usersRepository;
    constructor(usersRepository: UsersRepository);
    create(createUserDto: CreateUserDto): Promise<User>;
    findById(id: number): Promise<User>;
    findAll(page?: number, limit?: number, status?: string): Promise<{
        users: User[];
        total: number;
        page: number;
        limit: number;
    }>;
    update(id: number, updateUserDto: UpdateUserDto): Promise<User>;
    delete(id: number): Promise<{
        success: boolean;
    }>;
}
