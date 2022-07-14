import { IsNotEmpty } from 'class-validator';
import { Category } from 'src/category/entities/category.entity';
export class CreateSubcategoryDto {
  @IsNotEmpty()
  name: string;

  description?: string;

  @IsNotEmpty()
  category: Category;
}
