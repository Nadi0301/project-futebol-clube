import { Request, Response } from 'express';
import TeamsServices from '../services/teamsServices';
import mapStatusHTTP from '../utils/mapStatusHTTP';

class teamsController {
  constructor(
    private teamsService: TeamsServices,
  ) {}

  public async getAllTeams(req: Request, res: Response) {
    const { data, status } = await this.teamsService.getAllTeams();
    res.status(mapStatusHTTP(status)).json(data);
  }

  public async getTeamById(req: Request, res: Response) {
    const { id } = req.params;
    const serviceResponse = await this.teamsService.findById(Number(id));
    return res.status(mapStatusHTTP(serviceResponse.status)).json(serviceResponse.data);
  }
}

export default teamsController;
