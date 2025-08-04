
import Character from './domain.js';

export default class Game {
  constructor() {
    this.players = [];
  }
  start() {
    console.log('game started');
    const hero = new Character('Hero');
    this.players.push(hero);
  }
}

export class GameSavingData {
  constructor(data) {
    Object.assign(this, data);
  }
}

export function readGameSaving() {
  console.log('reading save');
  return {}; 
}

export function writeGameSaving(data) {
  console.log('writing save', data);
}
