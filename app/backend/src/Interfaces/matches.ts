import { ICRUD } from './Crud';

export default interface IMatch {
  id: number,
  homeTeamId: number,
  homeTeamGoals: number,
  awayTeamId: number,
  awayTeamGoals: number,
  inProgress: boolean,
}
export interface IMatchWithTeams extends IMatch {
  homeTeam: { teamName: string | undefined },
  awayTeam: { teamName: string | undefined },
}

export interface IMatchModel extends ICRUD<IMatch> {
  findAll(): Promise<IMatchWithTeams[]>,
}
