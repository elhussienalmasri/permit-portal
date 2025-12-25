import { Controller, Get, Post, Patch, Body, Param } from '@nestjs/common';
import { ApplicationsService } from './application.service';
import { CreateApplicationDto } from './dtos/create-application.dto';
import { UpdateApplicationDto } from './dtos/update-application.dto';

@Controller('applications')
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  // CREATE APPLICATION
  @Post()
  create(@Body() createApplicationDto: CreateApplicationDto) {
    return this.applicationsService.create(createApplicationDto);
  }

  // GET ALL APPLICATIONS
  @Get()
  findAll() {
    return this.applicationsService.findAll();
  }

  // GET ONE APPLICATION
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.applicationsService.findOne(id);
  }

  // UPDATE APPLICATION
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateApplicationDto: UpdateApplicationDto,
  ) {
    return this.applicationsService.update(id, updateApplicationDto);
  }
}
