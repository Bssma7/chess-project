import { Chess } from 'chess.js';

const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

/**
 * Validate a move and return new FEN and game status.
 * @param {string} currentFen - Current FEN string
 * @param {string} from - From square (e.g. 'e2')
 * @param {string} to - To square (e.g. 'e4')
 * @param {string|null} promotion - Promotion piece for pawn (q,r,b,n)
 * @returns {{ valid: boolean, fen?: string, status?: string, san?: string, error?: string }}
 */
export function validateAndApplyMove(currentFen, from, to, promotion = null) {
  try {
    const chess = new Chess(currentFen || START_FEN);
    const move = { from, to };
    if (promotion) move.promotion = promotion;

    const result = chess.move(move);
    if (!result) {
      return { valid: false, error: 'Invalid move' };
    }

    let status = 'active';
    if (chess.isCheckmate()) status = 'checkmate';
    else if (chess.isStalemate()) status = 'stalemate';
    else if (chess.isDraw()) status = 'draw';

    return {
      valid: true,
      fen: chess.fen(),
      status,
      san: result.san,
    };
  } catch (err) {
    return { valid: false, error: err.message || 'Invalid move' };
  }
}

export function getInitialFen() {
  return START_FEN;
}
