import { Injectable, OnModuleInit } from '@nestjs/common';
import { UserService } from 'src/users/user.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserSeed implements OnModuleInit {
  constructor(private readonly userService: UserService) {}

  async onModuleInit() {
    const user = await this.userService.findAll();
    if (user.length >0) return;

    const password = await bcrypt.hash('123456', 10);
    await this.userService.create({ username: 'usuario1', password });
    await this.userService.create({ username: 'usuario2', password });

    console.log('Usuarios creados');
  }
}
