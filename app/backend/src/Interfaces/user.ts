import { ICRUD } from './Crud';

export default interface IUser {
  id: number,
  username: string,
  role: string,
  email: string,
  password: string,
}
export interface login {
  email: string,
  password: string,
}
export interface Token {
  token: string,
}

export type userModel = ICRUD<login>;
