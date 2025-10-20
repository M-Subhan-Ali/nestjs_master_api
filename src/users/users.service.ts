import { ConflictException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

 async create(data: CreateUserDto) {
   try {
     const user = this.userRepo.create(data);
     return await this.userRepo.save(user);
   } catch (error) {
    if(error.code === '23505'){
        throw new ConflictException("Email already Exist!")
    }else{
        throw new InternalServerErrorException("something went wrong")
    }
   }
  }

  findAll() {
    return this.userRepo.find();
  }
}
