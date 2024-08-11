import { IsNotEmpty } from 'class-validator';

export class CreateBlogDto {
  @IsNotEmpty()
  title: string;

  @IsNotEmpty()
  blog_slug: string;
  featured_image?: string;
  description?: string;

  blog_content?: string;

  isActive?: boolean;
}
