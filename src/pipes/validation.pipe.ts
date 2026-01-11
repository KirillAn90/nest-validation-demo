import {
  PipeTransform,
  Injectable,
  BadRequestException,
  Type,
} from '@nestjs/common';
import { validateSync } from 'class-validator';
import { plainToClass } from 'class-transformer';
import { ArgumentMetadata } from '@nestjs/common';
import { ValidationError } from 'class-validator';

export class CreateUserDto {
  name: string;
  email: string;
}

@Injectable()
export class ValidationPipe implements PipeTransform<
  CreateUserDto,
  CreateUserDto
> {
  transform(value: CreateUserDto, metadata: ArgumentMetadata): CreateUserDto {
    if (value == null) {
      throw new BadRequestException('Value is required');
    }

    if (!metadata.metatype || !this.isValidMetatype(metadata.metatype)) {
      return value;
    }

    const object = plainToClass<CreateUserDto, CreateUserDto>(
      metadata.metatype,
      value,
    );

    const errors: ValidationError[] = validateSync(object);

    if (errors.length > 0) {
      throw new BadRequestException('Validation failed', {
        cause: errors,
      });
    }

    return value;
  }

  private isValidMetatype(
    metatype: Type<CreateUserDto>,
  ): metatype is Type<CreateUserDto> {
    return metatype === CreateUserDto;
  }
}
