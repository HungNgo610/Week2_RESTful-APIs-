import { IsEnum, IsOptional, IsString } from 'class-validator';
import { BookStatus } from '@prisma/client';

export class CreateBookDto {
  @IsString()
  title: string;

  @IsString()
  author: string;

  @IsOptional()
  @IsEnum(BookStatus)
  status?: BookStatus;
}
