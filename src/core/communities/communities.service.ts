
import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community } from './community.type';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search) {
      return this.communities;
    }

    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  findOne(id: string): Community | undefined {
    return this.communities.find(
      (community) => community.id === id,
    );
  }

  create(data: Omit<Community, 'id' | 'createdAt'>): Community {
    const community: Community = {
      id: randomUUID(),
      ...data,
      createdAt: new Date(),
    };

    this.communities.push(community);

    return community;
  }
}
