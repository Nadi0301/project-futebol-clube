import { Request, Response } from 'express';
import mapStatusHTTP from '../utils/mapStatusHTTP';
import MatchesService, {} from '../services/matchesServices';

export default class MatchesController {
  constructor(private service = new MatchesService()) {}

  public async findAll(req: Request, res: Response) {
    const { inProgress } = req.query;
    if (inProgress) {
      const response = await this.service.matchesInProgress(inProgress === 'true');
      return res.status(mapStatusHTTP(response.status)).json(response.data);
    }
    const response = await this.service.findAll();
    return res.status(mapStatusHTTP(response.status)).json(response.data);
  }

  public async updater(req: Request, res: Response) {
    const { id } = req.params;
    const serviceResponse = await this.service.updater(String(id));
    return res.status(mapStatusHTTP(serviceResponse.status)).json(serviceResponse.data);
  }

  public async updaterMatch(req: Request, res: Response) {
    const { id } = req.params;
    const { homeTeamGoals, awayTeamGoals } = req.body;
    const serviceResponse = await this.service.updateMatch(
      String(id),
      homeTeamGoals,
      awayTeamGoals,
    );
    return res.status(mapStatusHTTP(serviceResponse.status)).json(serviceResponse.data);
  }
}
