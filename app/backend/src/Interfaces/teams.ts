import { ICRUD } from './Crud';

export default interface Team {
  id: number,
  teamName: string,
}
export type TeamModel = ICRUD<Team>;
