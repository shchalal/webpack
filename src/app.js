
console.log('app.js загружен');
import Game, { readGameSaving as loadGame, writeGameSaving as saveGame, GameSavingData } from './game.js';



const game = new Game();


const saveData = loadGame();
if (saveData) {
  const state = new GameSavingData(saveData);
 
}

game.start();


saveGame({ level: 1, score: 100 });
