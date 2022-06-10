import { IsNotEmpty } from 'class-validator';

export class CreateProductDto {
  uuid?: string;
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  slug: string;

  @IsNotEmpty()
  description: string;

  @IsNotEmpty()
  available_stock: number;

  @IsNotEmpty()
  price: number;

  featured_image?: string;
}
