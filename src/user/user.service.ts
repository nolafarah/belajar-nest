import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { InjectModel } from '@nestjs/sequelize';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User)
        private user: typeof User,
  ) {}
  
  async create(createUserDto: CreateUserDto) {
    const user = await this.user.create(createUserDto as any);
    return user;
  }

  async findAll() {
    return { 
      message: 'This action returns all users',
      data: [{ id: 1, name: 'John Doe' }, { id: 2, name: 'Jane Smith'}]
    };
  }

  async findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  async remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
