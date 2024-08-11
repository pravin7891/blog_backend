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
import { PermissionsGuard } from 'src/rbac/permissions.guard';
import { Permissions } from 'src/rbac/permissions.decorator';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { comparePassword } from 'src/utils';
import { UpdateUserProfileDto } from './dto/update-profile.dto';
import { NotificationsService } from 'src/notifications/notifications.service';
import { RolesService } from 'src/roles/roles.service';
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private notificationService: NotificationsService,
    private rolesService: RolesService,
  ) {}

  @Post()
  @Permissions('create:users')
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

  /**
   * Get All USers list with all details -
   * @param query
   * @param req
   * @param res
   * @returns
   */
  @Get()
  @Permissions('getAll:users'.toLowerCase())
  async findAll(@Query() query, @Request() req, @Res() res: Response) {
    try {
      if (!query.page) {
        query.page = 1; //default page number is 1, if not provided
      }
      if (!query.perPage) {
        query.perPage = 15; //default per page is 15, if not provided
      }
      //console.log('called!: ');
      const filteredCount = await this.usersService.getCount(query);
      const totalPages = Math.ceil(filteredCount / query.perPage);
      if (query.page > totalPages) {
        query.page = totalPages;
      }
      //console.log('filteredCount: ', filteredCount, totalPages);

      const users = await this.usersService.getPaginatedList(query);
      return res
        .status(HttpStatus.OK)
        .json(
          responses.successWithPagination(
            users,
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

  /**
   * Get User profile
   * @param req
   * @param res
   * @returns
   */
  @Get('profile')
  async profile(@Request() req, @Res() res: Response) {
    try {
      //console.log('get Profile');
      const profile = await this.usersService.getProfile(req.user.userid); // params accept email or id

      return res.status(HttpStatus.OK).json(responses.successWithData(profile));
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }

  @Get(':id')
  @Permissions('get:user')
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

  @Delete(':id')
  @Permissions('delete:users')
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

  /**
   * Update user password
   * @param updatePasswordDto
   * @param req
   * @param res
   * @returns
   */
  @Post('update-password')
  async updatePassword(
    @Body() updatePasswordDto: UpdatePasswordDto,
    @Request() req,
    @Res() res: Response,
  ) {
    try {
      const user = await this.usersService.findUser(req.user.email);
      const idP = await comparePassword(
        updatePasswordDto.oldPassword,
        user.password,
      );
      if (!idP) {
        return res
          .status(HttpStatus.UNPROCESSABLE_ENTITY)
          .json(responses.errorWithUnProcessable('password does not match'));
      }

      user.password = updatePasswordDto.newPassword;
      await this.usersService.save(user);

      //send email notification to user
      await this.notificationService.sendMail(
        user.email,
        'User Password Update Successful!',
        'password-update',
        { ...user },
      );
      return res.status(HttpStatus.OK).json(responses.successWithNoData());
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }

  /**
   * Update user password
   * @param updatePasswordDto
   * @param req
   * @param res
   * @returns
   */
  @Patch('profile')
  async updateProfile(
    @Body() updateUserProfileDto: UpdateUserProfileDto,
    @Request() req,
    @Res() res: Response,
  ) {
    try {
      console.log('Inside updateprofile', req.user);
      const { user } = req;
      const id = user.userid;
      delete user.userid;
      delete user.loginHistory;

      const userUpdated = await this.usersService.update(id, {
        ...updateUserProfileDto,
      });
      //const userUpdated = await this.usersService.findOne(id);
      return res
        .status(HttpStatus.OK)
        .json(responses.successWithNoData('Profile updated successfully'));
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }

  @Post(':id')
  @Permissions('update:users')
  async update(
    @Param('id') id: number,
    @Body() updateUserDto: UpdateUserDto,
    @Res() res: Response,
  ) {
    try {
    const roles = updateUserDto.roles;
    updateUserDto.roles = undefined;
    const newRoles = []
    for (const role of roles) {
      const ro = await this.rolesService.findOne(role.id);
       if(ro){
        newRoles.push(ro);
       }
    }   

    updateUserDto.roles = [...newRoles]
    await this.usersService.update(id, updateUserDto);
    return res
        .status(HttpStatus.OK)
        .json(responses.successWithNoData('User updated successfully'));

    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }
}
