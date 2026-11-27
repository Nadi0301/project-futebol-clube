import { ModelStatic } from 'sequelize';
import TeamsModel from '../database/models/TeamsModel';
import teams from '../Interfaces/teams';
import { ServiceResponse } from '../Interfaces/serviceResponse';

export default class TeamsService {
  constructor(
    private teamsModel: ModelStatic<TeamsModel>,
  ) { }

  public async getAllTeams(): Promise<ServiceResponse<teams[]>> {
    const newteams = await this.teamsModel.findAll();
    return { status: 'SUCCESSFUL', data: newteams };
  }

  public async findById(id: number): Promise <ServiceResponse<teams>> {
    const team = await this.teamsModel.findOne({ where: { id } });
    if (!team) {
      return { status: 'NOT_FOUND', data: { message: 'teams not found' },
      };
    }
    return { status: 'SUCCESSFUL', data: team,
    };
  }
}
