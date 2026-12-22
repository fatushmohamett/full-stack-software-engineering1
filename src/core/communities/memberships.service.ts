import { Injectable, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Membership, MembershipDocument } from './membership.schema';

@Injectable()
export class MembershipsService {
  constructor(
    @InjectModel(Membership.name)
    private membershipModel: Model<MembershipDocument>,
  ) {}

  async create(userId: string, communityId: string) {
    try {
      return await this.membershipModel.create({
        userId,
        communityId,
        role: 'member',
      });
    } catch (error) {
      if (error.code === 11000) {
        throw new ConflictException('Membership already exists');
      }
      throw error;
    }
  }
}
