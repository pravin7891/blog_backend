import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Res,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import * as responses from '../utils/response.config';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post()
  async create(@Body() createRoleDto: CreateRoleDto, @Res() res: Response) {
    try {
      const role = await this.rolesService.create(createRoleDto);
      return res
        .status(HttpStatus.CREATED)
        .json(responses.successWithData(role));
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }

  @Get()
  async findAll(@Res() res: Response) {
    try {
      const resp = await this.rolesService.findAll();
      return res
        .status(HttpStatus.CREATED)
        .json(responses.successWithData(resp));
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Res() res: Response) {
    try {
      const role = await this.rolesService.findOne(+id);
      return res.status(HttpStatus.OK).json(responses.successWithData(role));
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }

  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() updateRoleDto: UpdateRoleDto,
    @Res() res: Response,
  ) {
    try {
      const updateRes = await this.rolesService.update(id, updateRoleDto);
      if (updateRes.raw.affectedRows > 0) {
        return res
          .status(HttpStatus.OK)
          .json(responses.successWithData(updateRes));
      }
      return res.status(HttpStatus.OK).json(responses.successWithNoData());
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: number, @Res() res: Response) {
    try {
      return this.rolesService.remove(id);
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }
}
