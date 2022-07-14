import { IsNotEmpty } from 'class-validator';
import { Subcategory } from 'src/subcategory/entities/subcategory.entity';

export class CreateCategoryDto {
  @IsNotEmpty()
  name: string;

  description?: string;

  subcategories?: Subcategory[];
}
