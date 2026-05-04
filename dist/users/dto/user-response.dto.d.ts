export declare class UserResponseDto {
    id: number;
    email: string;
    name: string;
    status: string;
    createdAt: string;
    updatedAt: string;
}
export declare class ListResponseDto {
    data: UserResponseDto[];
    meta: {
        total: number;
        page: number;
        limit: number;
    };
}
