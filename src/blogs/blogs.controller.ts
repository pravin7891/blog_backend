import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Req,
  Res,
} from '@nestjs/common';
import { Express, Request, Response } from 'express';
import { diskStorage } from 'multer';
import { FileInterceptor } from '@nestjs/platform-express';
import { BlogsService } from './blogs.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from 'src/rbac/permissions.guard';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';

@Controller('blogs')
export class BlogsController {
  constructor(private readonly blogsService: BlogsService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('featured_image', {
      storage: diskStorage({
        destination: function (req, file, cb) {
          cb(null, './public/upload/blog');
        },
        filename: function (req, file, cb) {
          cb(null, `${file.originalname}`);
        },
      }),
    }),
  )
  create(@Body() createBlogDto: CreateBlogDto, @Req() req: Request) {
    //console.log(createBlogDto, req.file);
    const path = req.file.path;
    console.log(path);
    return ''; //this.blogsService.create(createBlogDto);
  }

  @Get('getimage/:imgId')
  getFeatureImage(@Param('imgId') imgId, @Res() res: Response) {
    return res.sendFile(imgId, { root: 'upload' });
  }

  @Get()
  findAll() {
    return this.blogsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.blogsService.findOne(+id);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBlogDto: UpdateBlogDto) {
    return this.blogsService.update(+id, updateBlogDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.blogsService.remove(+id);
  }
}
