import { Repository } from 'typeorm';
import { User } from '../database/entities/user.entity';
export declare class UsersRepository {
    private readonly repository;
    constructor(repository: Repository<User>);
    create(userData: Partial<User>): Promise<User>;
    findById(id: number): Promise<User | null>;
    findAll(page?: number, limit?: number, status?: string): Promise<[User[], number]>;
    update(id: number, userData: Partial<User>): Promise<User | null>;
    delete(id: number): Promise<boolean>;
    findByEmail(email: string): Promise<User | null>;
}
