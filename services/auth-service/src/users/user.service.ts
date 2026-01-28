import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './users.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) {}

    findByUsername(username: string) {
        return this.userRepository.findOne({ where: { username } });
    }

    create(user: Partial<User>) {
        return this.userRepository.save(user);
    }

    findAll() {
        return this.userRepository.find();
    }
}