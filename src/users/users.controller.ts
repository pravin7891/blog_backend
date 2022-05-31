import {
  Controller,
  Request,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Res,
  HttpStatus,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Response } from 'express';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as responses from '../utils/response.config';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RbacService } from 'src/rbac/rbac.service';
import { PermissionsGuard } from 'src/rbac/permissions.guard';
import { Permissions } from 'src/rbac/permissions.decorator';

@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private rbacService: RbacService,
  ) {}

  @Post()
  async create(@Body() createUserDto: CreateUserDto, @Res() res: Response) {
    try {
      const user = await this.usersService.create(createUserDto);
      user.password = undefined;
      return res
        .status(HttpStatus.CREATED)
        .json(responses.successWithData(user));
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }

  @Get()
  @Permissions('manage:users')
  async findAll(@Query() query, @Request() req, @Res() res: Response) {
    try {
      // const isP = await this.rbacService.checkAccess(
      //   'manage:users',
      //   req.user.roles,
      // );
      // if (!isP) {
      //   console.log('ACCESS DENIED');
      //   return res
      //     .status(HttpStatus.UNAUTHORIZED)
      //     .json(responses.errorUnAuthorized());
      // }

      if (!query.page) {
        query.page = 1; //default page number is 1, if not provided
      }
      if (!query.perPage) {
        query.perPage = 2; //default per page is 10, if not provided
      }
      const filteredCount = await this.usersService.getCount(query);
      const totalPages = Math.ceil(filteredCount / query.perPage);
      if (query.page > totalPages) {
        query.page = totalPages;
      }
      console.log('filteredCount: ', filteredCount, totalPages);

      const users = await this.usersService.getPaginatedList(query);
      return res
        .status(HttpStatus.OK)
        .json(responses.successWithPagination(users, totalPages, query.page));
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }

  /**
   * Get User profile
   * @param req
   * @param res
   * @returns
   */
  @UseGuards(PermissionsGuard)
  @Get('profile')
  @Permissions('manage:users')
  async profile(@Request() req, @Res() res: Response) {
    try {
      console.log('get Profile');
      return res
        .status(HttpStatus.OK)
        .json(responses.successWithData(req.user));
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: number, @Res() res: Response) {
    try {
      const user = await this.usersService.findOne(id);
      if (!user) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json({ message: 'User not found' });
      }
      return res.status(HttpStatus.OK).json(user);
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @Res() res: Response,
  ) {
    return this.usersService.update(+id, updateUserDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: number, @Res() res: Response) {
    try {
      await this.usersService.remove(id);
      return res.status(HttpStatus.OK).json(responses.successWithNoData());
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }
}
