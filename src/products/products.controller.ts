import {
  Controller,
  Get,
  Query,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  Res,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { diskStorage, MulterError } from 'multer';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import * as responses from '../utils/response.config';
import { FileInterceptor } from '@nestjs/platform-express';
import { setDestination, imageFileFilter } from '../utils';
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('featured_image', {
      storage: diskStorage({
        destination: function (req, file, cb) {
          cb(null, './public/upload/products');
        },
        filename: function (req, file, cb) {
          cb(null, `${file.originalname}`);
        },
      }),
      fileFilter: imageFileFilter,
    }),
  )
  async create(
    @Body() createProductDto: CreateProductDto,
    @Req() req: any,
    @Res() res: Response,
  ) {
    console.info('imginfo: ', req.file, req.fileValidationError);
    try {
      if (req.fileValidationError) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json(
            responses.errorWithValidation([
              'Only jpg, jpeg and svg images under 2MB are allowd',
            ]),
          );
      }
      createProductDto.featured_image = req.file?.path;
      const created = await this.productsService.create(createProductDto);
      if (created === false) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json(responses.errorWithValidation('Unable to process the request'));
      }
      return res
        .status(HttpStatus.CREATED)
        .json(responses.successWithData(createProductDto));
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }

  @Get()
  async findAll(@Query() query, @Req() req: Request, @Res() res: Response) {
    try {
      if (!query.page) {
        query.page = 1; //default page number is 1, if not provided
      }
      if (!query.perPage) {
        query.perPage = 2; //default per page is 10, if not provided
      }

      const filteredCount = await this.productsService.getCount(query);
      const totalPages = Math.ceil(filteredCount / query.perPage);
      if (query.page > totalPages) {
        query.page = totalPages;
      }
      //console.log('filteredCount: ', filteredCount, totalPages);

      const productList = await this.productsService.getPaginatedList(query);
      return res
        .status(HttpStatus.OK)
        .json(
          responses.successWithPagination(
            productList,
            totalPages,
            query.page,
            query.perPage,
          ),
        );
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }

  @Get(':uuid')
  async findOne(@Param('uuid') uuid: string) {
    console.log('Find UUID', uuid);
    return await this.productsService.findOne(uuid);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(+id, updateProductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(+id);
  }
}
