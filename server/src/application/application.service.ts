import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  Application,
  ApplicationDocument,
} from './schemas/application.schema';
import { CreateApplicationDto } from './dtos/create-application.dto';
import { UpdateApplicationDto } from './dtos/update-application.dto';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectModel(Application.name)
    private applicationModel: Model<ApplicationDocument>,
  ) {}

  // CREATE
  async create(
    createApplicationDto: CreateApplicationDto,
  ): Promise<Application> {
    const application = new this.applicationModel(
      createApplicationDto,
    );
    return application.save();
  }

  // GET ALL
  async findAll(): Promise<Application[]> {
    return this.applicationModel.find().exec();
  }

  // GET ONE BY ID
  async findOne(id: string): Promise<Application> {
    const application = await this.applicationModel
      .findById(id)
      .exec();

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    return application;
  }

    // UPDATE APPLICATION
  async update(
    id: string,
    updateApplicationDto: UpdateApplicationDto,
  ): Promise<Application> {
    const updatedApplication =
      await this.applicationModel.findByIdAndUpdate(
        id,
        updateApplicationDto,
        { new: true }, // return updated document
      );

    if (!updatedApplication) {
      throw new NotFoundException('Application not found');
    }

    return updatedApplication;
  }
}
