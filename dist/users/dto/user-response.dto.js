"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListResponseDto = exports.UserResponseDto = void 0;
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
class UserResponseDto {
    id;
    email;
    name;
    status;
    createdAt;
    updatedAt;
}
exports.UserResponseDto = UserResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User unique identifier',
        example: 1,
        type: 'number',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], UserResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User email address',
        example: 'user@example.com',
        type: 'string',
        format: 'email',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], UserResponseDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User full name',
        example: 'John Doe',
        type: 'string',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], UserResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User account status',
        example: 'active',
        enum: ['active', 'inactive'],
        type: 'string',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], UserResponseDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User account creation timestamp',
        example: '2023-01-01T00:00:00.000Z',
        type: 'string',
        format: 'date-time',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], UserResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User account last update timestamp',
        example: '2023-01-01T00:00:00.000Z',
        type: 'string',
        format: 'date-time',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], UserResponseDto.prototype, "updatedAt", void 0);
class ListResponseDto {
    data;
    meta;
}
exports.ListResponseDto = ListResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Array of users',
        type: 'array',
        items: { $ref: '#/components/schemas/UserResponseDto' },
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Array)
], ListResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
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
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Object)
], ListResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=user-response.dto.js.map