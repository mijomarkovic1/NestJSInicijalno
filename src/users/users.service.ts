import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
    private dataSource: DataSource,
  ) {}

  create(ime: string, prezime: string): Promise<User> {
    const user = this.userRepo.create({ ime, prezime });
    return this.userRepo.save(user);
  }
}
