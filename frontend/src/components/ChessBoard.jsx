import { useMemo, useState, useEffect } from 'react';
import { Chess } from 'chess.js';

// Unicode chess pieces with improved symbols
const PIECES = {
  K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙',
  k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟'
};

// Piece values for visual effects
const PIECE_VALUES = {
  p: 1, n: 3, b: 3, r: 5, q: 9, k: 0
};

// Parse FEN notation to board array
function parseFen(fen) {
  if (!fen) return Array(8).fill(null).map(() => Array(8).fill(null));
  
  const [position] = fen.split(' ');
  const rows = position.split('/');
  const board = [];
  
  for (const row of rows) {
    const line = [];
    for (const c of row) {
      if (/\d/.test(c)) {
        const emptyCount = parseInt(c);
        for (let i = 0; i < emptyCount; i++) {
          line.push(null);
        }
      } else {
        line.push(c);
      }
    }
    board.push(line);
  }
  
  return board;
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = [8, 7, 6, 5, 4, 3, 2, 1];

export default function ChessBoard({ 
  fen, 
  orientation = 'white', 
  selected, 
  legalMoves = [], 
  onSquareClick,
  interactive = true,
  isFullscreen = false,
  onExitFullscreen = null 
}) {
  const board = useMemo(() => parseFen(fen), [fen]);
  const isFlipped = orientation === 'black';
  const ranks = isFlipped ? [...RANKS].reverse() : RANKS;
  const files = isFlipped ? [...FILES].reverse() : FILES;
  
  const [draggedPiece, setDraggedPiece] = useState(null);
  const [draggedFrom, setDraggedFrom] = useState(null);
  const [dragOverSquare, setDragOverSquare] = useState(null);
  const [lastMove, setLastMove] = useState(null);
  const [checkSquare, setCheckSquare] = useState(null);
  const [isCheckmate, setIsCheckmate] = useState(false);

  // Track check, checkmate state
  useEffect(() => {
    if (!fen) return;
    
    try {
      const chess = new Chess(fen);
      const inCheck = chess.inCheck();
      const mate = chess.isCheckmate();
      setIsCheckmate(mate);
      
      if (inCheck) {
        const turn = chess.turn();
        const kingSquare = findKingSquare(chess, turn);
        setCheckSquare(kingSquare);
      } else {
        setCheckSquare(null);
      }
    } catch (err) {
      console.error('Chess state error:', err);
    }
  }, [fen]);

  // Get piece at square
  const getPieceAt = (square) => {
    const file = square.charCodeAt(0) - 97; // 'a' = 0
    const rank = 8 - parseInt(square[1]); // '8' = 0
    return board[rank]?.[file];
  };

  // Handle drag start
  const handleDragStart = (e, square) => {
    if (!interactive) return;
    
    const piece = getPieceAt(square);
    if (!piece) return;

    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('square', square);
    
    setDraggedPiece(piece);
    setDraggedFrom(square);
    
    // Create custom drag image
    const dragImage = document.createElement('div');
    dragImage.textContent = PIECES[piece];
    dragImage.style.fontSize = '48px';
    dragImage.style.position = 'absolute';
    dragImage.style.top = '-1000px';
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 24, 24);
    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  // Handle drag over
  const handleDragOver = (e, square) => {
    if (!interactive || !draggedFrom) return;
    
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverSquare(square);
  };

  // Handle drag leave
  const handleDragLeave = () => {
    setDragOverSquare(null);
  };

  // Handle drop - pass both from and to in one call to avoid state timing issues
  const handleDrop = (e, square) => {
    e.preventDefault();

    if (!interactive || !draggedFrom) return;

    const fromSquare = e.dataTransfer.getData('square');

    if (fromSquare && fromSquare !== square) {
      onSquareClick(square, fromSquare);
    }

    setDraggedPiece(null);
    setDraggedFrom(null);
    setDragOverSquare(null);
  };

  // Handle drag end
  const handleDragEnd = () => {
    setDraggedPiece(null);
    setDraggedFrom(null);
    setDragOverSquare(null);
  };

  // Handle click
  const handleClick = (square) => {
    if (!interactive) return;
    onSquareClick(square);
  };

  // Find king square
  const findKingSquare = (chess, color) => {
    const board = chess.board();
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 8; j++) {
        const piece = board[i][j];
        if (piece && piece.type === 'k' && piece.color === color) {
          return String.fromCharCode(97 + j) + (8 - i);
        }
      }
    }
    return null;
  };

  // Get piece color class
  const getPieceColorClass = (piece) => {
    if (!piece) return '';
    return piece === piece.toUpperCase() ? 'white-piece' : 'black-piece';
  };

  return (
    <div className={`chess-board-container ${isFullscreen ? 'fullscreen' : ''} ${checkSquare || isCheckmate ? 'has-status' : ''}`}>
      {isFullscreen && onExitFullscreen && (
        <button
          type="button"
          className="chess-exit-fullscreen"
          onClick={onExitFullscreen}
          title="Exit fullscreen"
          aria-label="Exit fullscreen"
        >
          <svg viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          Exit fullscreen
        </button>
      )}
      <div 
        className="chess-board"
        onDragOver={(e) => { if (interactive && draggedFrom) e.preventDefault(); }}
      >
        {ranks.map((rank, ri) => (
          <div key={rank} className="chess-rank">
            {files.map((file, fi) => {
              const square = `${file}${rank}`;
              const row = isFlipped ? 7 - ri : ri;
              const col = isFlipped ? 7 - fi : fi;
              const isLight = (row + col) % 2 === 0;
              
              const piece = getPieceAt(square);
              const isSelected = selected === square;
              const isLegalMove = legalMoves.includes(square);
              const isDraggingThis = draggedFrom === square;
              const isDragOver = dragOverSquare === square;
              const canCapture = isLegalMove && piece;
              const isInCheck = checkSquare === square;
              const isCheckmateSquare = isCheckmate && isInCheck;
              const isLastMoveSquare = lastMove && (lastMove.from === square || lastMove.to === square);

              return (
                <div
                  key={square}
                  className={`
                    chess-square 
                    ${isLight ? 'light' : 'dark'}
                    ${isSelected ? 'selected' : ''}
                    ${isLegalMove ? 'legal' : ''}
                    ${isDraggingThis ? 'dragging' : ''}
                    ${isDragOver && isLegalMove ? 'drag-over' : ''}
                    ${canCapture ? 'can-capture' : ''}
                    ${isInCheck ? 'in-check' : ''}
                    ${isCheckmateSquare ? 'checkmate' : ''}
                    ${isLastMoveSquare ? 'last-move' : ''}
                  `}
                  onClick={() => handleClick(square)}
                  onDragOver={(e) => handleDragOver(e, square)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, square)}
                  data-square={square}
                >
                  {/* Rank label (leftmost file) */}
                  {fi === 0 && (
                    <span className="rank-label">{rank}</span>
                  )}
                  
                  {/* File label (bottom rank) */}
                  {ri === ranks.length - 1 && (
                    <span className="file-label">{file}</span>
                  )}

                  {/* Chess piece */}
                  {piece && !isDraggingThis && (
                    <div
                      className={`chess-piece ${getPieceColorClass(piece)}`}
                      draggable={interactive}
                      onDragStart={(e) => handleDragStart(e, square)}
                      onDragEnd={handleDragEnd}
                    >
                      {PIECES[piece]}
                    </div>
                  )}

                  {/* Legal move indicator */}
                  {isLegalMove && !piece && (
                    <div className="move-indicator" />
                  )}

                  {/* Capture indicator */}
                  {canCapture && (
                    <div className="capture-indicator" />
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {(checkSquare || isCheckmate) && (
        <div className={`chess-status-badge ${isCheckmate ? 'checkmate' : 'check'}`}>
          {isCheckmate ? 'CHECKMATE!' : 'CHECK!'}
        </div>
      )}

      <style>{`
        .chess-board-container {
          display: inline-block;
          position: relative;
        }

        .chess-board-container.has-status {
          padding-bottom: 3.5rem;
        }

        .chess-board-container.fullscreen {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 9999;
          background: rgba(0, 0, 0, 0.95);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-4);
        }

        .chess-exit-fullscreen {
          position: absolute;
          top: var(--space-4);
          right: var(--space-4);
          z-index: 10000;
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          background: rgba(255, 255, 255, 0.95);
          color: var(--color-slate);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-lg);
          font-weight: var(--font-semibold);
          cursor: pointer;
          transition: all var(--transition);
          box-shadow: var(--shadow-md);
        }

        .chess-exit-fullscreen:hover {
          background: white;
          transform: scale(1.05);
          box-shadow: var(--shadow-lg);
        }

        .chess-exit-fullscreen svg {
          width: 20px;
          height: 20px;
        }

        .chess-board-container.fullscreen .chess-board {
          width: min(95vh, 95vw);
          height: min(95vh, 95vw);
          max-width: 800px;
          max-height: 800px;
        }

        .chess-board {
          display: grid;
          grid-template-columns: repeat(8, 1fr);
          grid-template-rows: repeat(8, 1fr);
          width: 100%;
          max-width: 650px;
          aspect-ratio: 1;
          border: 6px solid var(--color-forest);
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(var(--color-slate-rgb), 0.2),
                      0 8px 24px rgba(var(--color-slate-rgb), 0.15);
          background: var(--color-bg-elevated);
          user-select: none;
          -webkit-user-select: none;
          -moz-user-select: none;
          -ms-user-select: none;
          position: relative;
        }

        .chess-board::before {
          content: '';
          position: absolute;
          inset: -6px;
          background: linear-gradient(45deg, var(--color-forest), var(--color-sage));
          border-radius: var(--radius-xl);
          z-index: -1;
          opacity: 0.5;
          filter: blur(20px);
        }

        .chess-rank {
          display: contents;
        }

        .chess-square {
          aspect-ratio: 1;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          min-width: 0;
          min-height: 0;
        }

        .chess-square.light {
          background: linear-gradient(135deg, #f5f5dc 0%, #f0ead6 100%);
        }

        .chess-square.dark {
          background: linear-gradient(135deg, #90AB8B 0%, #7a9575 100%);
        }

        .chess-square:hover {
          filter: brightness(1.05);
        }

        .chess-square.selected {
          background: rgba(255, 215, 0, 0.4) !important;
          box-shadow: inset 0 0 0 4px rgba(255, 215, 0, 0.9),
                      0 0 20px rgba(255, 215, 0, 0.3);
          animation: selectedPulse 1.5s ease-in-out infinite;
        }

        @keyframes selectedPulse {
          0%, 100% {
            box-shadow: inset 0 0 0 4px rgba(255, 215, 0, 0.9),
                        0 0 20px rgba(255, 215, 0, 0.3);
          }
          50% {
            box-shadow: inset 0 0 0 4px rgba(255, 215, 0, 1),
                        0 0 30px rgba(255, 215, 0, 0.5);
          }
        }

        .chess-square.in-check {
          background: rgba(220, 38, 38, 0.5) !important;
          box-shadow: inset 0 0 0 4px rgba(220, 38, 38, 0.9),
                      0 0 30px rgba(220, 38, 38, 0.5);
          animation: checkPulse 0.8s ease-in-out infinite;
        }

        .chess-square.checkmate {
          background: rgba(185, 28, 28, 0.7) !important;
          box-shadow: inset 0 0 0 5px rgba(220, 38, 38, 1),
                      0 0 40px rgba(220, 38, 38, 0.8),
                      0 0 80px rgba(220, 38, 38, 0.4);
          animation: checkmatePulse 1s ease-in-out infinite;
        }

        @keyframes checkPulse {
          0%, 100% {
            box-shadow: inset 0 0 0 4px rgba(220, 38, 38, 0.9),
                        0 0 30px rgba(220, 38, 38, 0.5);
          }
          50% {
            box-shadow: inset 0 0 0 4px rgba(220, 38, 38, 1),
                        0 0 40px rgba(220, 38, 38, 0.7);
          }
        }

        @keyframes checkmatePulse {
          0%, 100% {
            box-shadow: inset 0 0 0 5px rgba(220, 38, 38, 1),
                        0 0 40px rgba(220, 38, 38, 0.8),
                        0 0 80px rgba(220, 38, 38, 0.4);
            transform: scale(1);
          }
          50% {
            box-shadow: inset 0 0 0 6px rgba(255, 255, 255, 0.3),
                        0 0 50px rgba(220, 38, 38, 1),
                        0 0 100px rgba(220, 38, 38, 0.6);
            transform: scale(1.02);
          }
        }

        .chess-status-badge {
          position: absolute;
          bottom: -2.5rem;
          left: 50%;
          transform: translateX(-50%);
          padding: var(--space-2) var(--space-6);
          border-radius: var(--radius-lg);
          font-weight: var(--font-bold);
          font-size: var(--text-lg);
          z-index: 10;
          animation: badgePulse 1.2s ease-in-out infinite;
          white-space: nowrap;
        }

        .chess-status-badge.check {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          color: white;
          box-shadow: 0 4px 20px rgba(220, 38, 38, 0.6),
                      inset 0 1px 0 rgba(255, 255, 255, 0.2);
          border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .chess-status-badge.checkmate {
          background: linear-gradient(135deg, #b91c1c, #7f1d1d);
          color: white;
          font-size: var(--text-xl);
          padding: var(--space-3) var(--space-8);
          box-shadow: 0 6px 30px rgba(185, 28, 28, 0.7),
                      0 0 60px rgba(220, 38, 38, 0.4),
                      inset 0 1px 0 rgba(255, 255, 255, 0.2);
          border: 3px solid rgba(255, 255, 255, 0.4);
          animation: checkmateBadgePulse 0.8s ease-in-out infinite;
        }

        @keyframes badgePulse {
          0%, 100% { opacity: 1; transform: translateX(-50%) scale(1); }
          50% { opacity: 0.9; transform: translateX(-50%) scale(1.05); }
        }

        @keyframes checkmateBadgePulse {
          0%, 100% {
            opacity: 1;
            transform: translateX(-50%) scale(1);
            box-shadow: 0 6px 30px rgba(185, 28, 28, 0.7),
                        0 0 60px rgba(220, 38, 38, 0.4),
                        inset 0 1px 0 rgba(255, 255, 255, 0.2);
          }
          50% {
            opacity: 1;
            transform: translateX(-50%) scale(1.08);
            box-shadow: 0 8px 40px rgba(185, 28, 28, 0.9),
                      0 0 80px rgba(220, 38, 38, 0.6),
                      inset 0 1px 0 rgba(255, 255, 255, 0.2);
          }
        }

        .chess-square.last-move {
          background: rgba(var(--color-forest-rgb), 0.25) !important;
          position: relative;
        }

        .chess-square.last-move::after {
          content: '';
          position: absolute;
          inset: 8%;
          border: 2px solid rgba(var(--color-forest-rgb), 0.6);
          border-radius: 4px;
          pointer-events: none;
        }

        .chess-square.legal {
          cursor: pointer;
        }

        .chess-square.legal:hover {
          filter: brightness(1.15);
        }

        .chess-square.dragging {
          opacity: 0.4;
        }

        .chess-square.drag-over {
          background: rgba(var(--color-forest-rgb), 0.5) !important;
          box-shadow: inset 0 0 0 3px var(--color-forest);
        }

        /* Rank and File labels */
        .rank-label,
        .file-label {
          position: absolute;
          font-size: clamp(0.6rem, 1.2vw, 0.75rem);
          font-weight: var(--font-bold);
          pointer-events: none;
          user-select: none;
        }

        .rank-label {
          top: 4px;
          left: 4px;
        }

        .file-label {
          bottom: 4px;
          right: 4px;
        }

        .chess-square.light .rank-label,
        .chess-square.light .file-label {
          color: var(--color-sage);
          opacity: 0.6;
        }

        .chess-square.dark .rank-label,
        .chess-square.dark .file-label {
          color: var(--color-cream);
          opacity: 0.6;
        }

        /* Chess pieces - fixed aspect, scale with square */
        .chess-piece {
          font-size: clamp(1.25rem, 6vmin, 4rem);
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: grab;
          pointer-events: auto;
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1),
                      filter 0.2s ease;
          user-select: none;
          -webkit-user-drag: element;
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
        }

        .chess-piece.white-piece {
          filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.3))
                  drop-shadow(0 0 2px rgba(255, 255, 255, 0.8));
        }

        .chess-piece.black-piece {
          filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.5))
                  drop-shadow(0 0 1px rgba(0, 0, 0, 0.4));
        }

        .chess-piece:hover {
          transform: scale(1.05);
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))
                  brightness(1.1);
        }

        .chess-piece:active {
          cursor: grabbing;
          transform: scale(1.15) rotate(5deg);
          filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.4))
                  brightness(1.2);
        }

        .chess-board-container.fullscreen .chess-piece {
          font-size: clamp(2rem, 8vmin, 5rem);
        }

        .chess-board-container.fullscreen.has-status .chess-status-badge {
          bottom: 1rem;
        }

        .chess-board-container.fullscreen.has-status {
          padding-bottom: 0;
        }

        /* Move indicators */
        .move-indicator {
          width: 32%;
          height: 32%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(var(--color-forest-rgb), 0.5) 0%, 
                                              rgba(var(--color-forest-rgb), 0.3) 70%,
                                              transparent 100%);
          pointer-events: none;
          animation: moveDot 1.5s ease-in-out infinite;
          box-shadow: 0 0 10px rgba(var(--color-forest-rgb), 0.4);
        }

        @keyframes moveDot {
          0%, 100% {
            transform: scale(1);
            opacity: 0.5;
          }
          50% {
            transform: scale(1.3);
            opacity: 0.8;
          }
        }

        .capture-indicator {
          position: absolute;
          inset: 4%;
          border-radius: 50%;
          border: 5px solid rgba(220, 38, 38, 0.8);
          pointer-events: none;
          animation: captureRing 1s ease-in-out infinite;
          box-shadow: 0 0 20px rgba(220, 38, 38, 0.5),
                      inset 0 0 20px rgba(220, 38, 38, 0.2);
        }

        @keyframes captureRing {
          0%, 100% {
            transform: scale(1);
            opacity: 0.8;
            border-width: 5px;
          }
          50% {
            transform: scale(1.08);
            opacity: 1;
            border-width: 6px;
          }
        }

        /* Responsive */
        @media (max-width: 768px) {
          .chess-board {
            max-width: 100%;
            border-width: 3px;
          }

          .chess-piece {
            font-size: clamp(1.5rem, 8vw, 2.5rem);
          }
        }

        /* Touch device optimizations */
        @media (hover: none) {
          .chess-square:hover {
            filter: none;
          }

          .chess-square:active {
            filter: brightness(1.2);
          }

          .chess-piece {
            cursor: pointer;
          }
        }
      `}</style>
    </div>
  );
}
