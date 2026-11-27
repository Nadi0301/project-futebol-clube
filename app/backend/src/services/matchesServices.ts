import IMatch from '../Interfaces/matches';
import Match from '../database/models/matchesModel';
import { ServiceResponse } from '../Interfaces/serviceResponse';
import TeamsModel from '../database/models/TeamsModel';

export default class MatchesService {
  constructor(
    private model = Match,
  ) {}

  public async matchesInProgress(inProgress: boolean): Promise<ServiceResponse<IMatch[]>> {
    const matches = await this.model.findAll({
      include: [
        {
          model: TeamsModel,

          as: 'homeTeam',
          attributes: ['teamName'],
        },
        {
          model: TeamsModel,

          as: 'awayTeam',
          attributes: ['teamName'],
        },
      ],
    });
    const filterMatches = matches.filter((match) => match.inProgress === inProgress);
    return { status: 'SUCCESSFUL', data: filterMatches };
  }

  public async updateMatch(id: string, homeTeamGoals: number, awayTeamGoals: number)
    : Promise<ServiceResponse<{ message: string }>> {
    await this.model.update({ homeTeamGoals, awayTeamGoals }, { where: { id } });
    return { status: 'SUCCESSFUL', data: { message: 'Match updated!' } };
  }

  public async updater(id:string): Promise<ServiceResponse<{ message: string }>> {
    await this.model.update({ inProgress: false }, { where: { id } });
    return { status: 'SUCCESSFUL', data: { message: 'Finished' } };
  }

  public async findAll(): Promise<ServiceResponse<IMatch[]>> {
    const matches = await this.model.findAll({
      include: [
        {
          model: TeamsModel,
          foreignKey: 'homeTeamId',
          as: 'homeTeam',
          attributes: { exclude: ['id'] },
        },
        {
          model: TeamsModel,
          foreignKey: 'awayTeamId',
          as: 'awayTeam',
          attributes: { exclude: ['id'] },
        },
      ],

    });
    return { status: 'SUCCESSFUL', data: matches };
  }
}
