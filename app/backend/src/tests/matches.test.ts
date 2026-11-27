import * as sinon from 'sinon';
import * as chai from 'chai';
// @ts-ignore
import chaiHttp = require('chai-http');

import { app } from '../app';
import MatchesService from '../services/matchesServices';
import Match from '../database/models/matchesModel';



chai.use(chaiHttp);

const { expect } = chai;
describe('Matches test', () => {
   /* it('deve retornar todas as partidas', async function () {
      sinon.stub(Match,'findAll').resolves(matches as any);
      const { status, body } = await chai.request(app).get('/matches');
      expect(status).to.equal(200);
      expect(body).to.deep.equal(matches);
    });
    it('deve retornar todas as partidas em andamento', async function () {
      sinon.stub().resolves(matches as any);
      const { status, body } = await chai
        .request(app)
        .get('/matches?inProgress=true');
      expect(status).to.equal(200);
      expect(body).to.deep.equal(matchesInProgress);
    });
    it('deve devolver todas as partidas finalizadas', async function () {
      sinon.stub().resolves(matches as any);
      const { status, body } = await chai
        .request(app)
        .get('/matches?inProgress=false');
      expect(status).to.equal(200);
      expect(body).to.deep.equal(filterMatches);
    });
    it('não deveria ser capaz de terminar uma partida sem um token', async function () {
      
      const { status, body } = await chai
        .request(app)
        .patch('/matches/1/finish');
      expect(status).to.equal(401);
      expect(body).to.deep.equal({ message: 'Token not found' });
    });
    it('não deveria ser capaz de terminar uma partida com um token inválido', async function () {
      sinon.stub().resolves(matches[0] as any);
      const { status, body } = await chai
        .request(app)
        .patch('/matches/1/finish')
        .set('Authorization', `Bearer ${formatToken}`);
      expect(status).to.equal(401);
      expect(body).to.deep.equal({ message: 'Token must be a valid token' });
    });
    it.skip('should be able to finish a match', async function () {
      sinon.stub().resolves(matches[0] as any);
      const { status, body } = await chai
        .request(app)
        .patch('/matches/1/finish')
        .set('Authorization', `Bearer ${token}`);
      expect(status).to.equal(200);
      expect(body).to.deep.equal({ message: 'Finished' });
    });*/
  })

