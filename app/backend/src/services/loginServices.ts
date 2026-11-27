import * as bcrypt from 'bcryptjs';
import UserModel from '../database/models/userModel';
import jwtUtil from '../utils/jwtUtil';
import { Token } from '../Interfaces/token';
import { Role, ServiceResponse } from '../Interfaces/serviceResponse';
import { Login } from '../Interfaces/login';

export default class LoginService {
  constructor(
    private userModel = UserModel,
  ) { }

  public async Login(login: Login): Promise<ServiceResponse<Token>> {
    if (!login.email || !login.password) {
      return { status: 'INVALID_DATA',
        data: { message: 'All fields must be filled' } };
    }

    try {
      const findUser = await this.userModel.findOne({ where: { email: login.email } });

      if (!findUser || !bcrypt.compareSync(login.password, findUser.password)) {
        return { status: 'UNAUTHORIZED', data: { message: 'Invalid email or password' } };
      }

      const { email, id } = findUser;
      const token = jwtUtil.sign({ email, id });
      return { status: 'SUCCESSFUL', data: { token } };
    } catch (error) {
      return { status: 'UNAUTHORIZED', data: { message: 'Invalid email or password' } };
    }
  }

  public async roleUser(email: string): Promise<ServiceResponse<Role>> {
    const user = await this.userModel.findOne({ where: { email } });
    if (!user) return { status: 'NOT_FOUND', data: { message: 'User not found' } };
    const { role } = user.dataValues;
    return { status: 'SUCCESSFUL', data: { role } };
  }
}
