import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ApplicationDocument = Application & Document;

@Schema()
export class Application {
  @Prop({ required: true })
  applicant_name: string;

  @Prop({ required: true, lowercase: true, trim: true })
  applicant_email: string;

  @Prop({ required: true })
  permit_type: string;

  @Prop({
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending',
  })
  application_status: 'Pending' | 'Approved' | 'Rejected';


  @Prop({ required: false, trim: true })
  description?: string;

  @Prop({ default: Date.now })
  submitted_at: Date;
}

export const ApplicationSchema =
  SchemaFactory.createForClass(Application);