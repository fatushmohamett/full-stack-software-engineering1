
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ _id: false })
class Profile {
  @Prop()
  bio: string;

  @Prop()
  location: string;
}

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true })
  email: string;

  @Prop({ type: Profile, default: {} })
  profile: Profile;

  @Prop({ type: [String], default: [] })
  skills: string[];
}

export const UserSchema = SchemaFactory.createForClass(User);
