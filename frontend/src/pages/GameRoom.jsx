import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Chess } from 'chess.js';
import { useAuth } from '../context/AuthContext';
import { getSocket } from '../services/socket';
import api from '../services/api';
import ChessBoard from '../components/ChessBoard';
import ChatBox from '../components/ChatBox';

export default function GameRoom() {
  const { gameId } = useParams();
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [legalMoves, setLegalMoves] = useState([]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [chatOpen, setChatOpen] = useState(true);
  const [showMoveHistory, setShowMoveHistory] = useState(true);
  const [capturedPieces, setCapturedPieces] = useState({ white: [], black: [] });
  const [messages, setMessages] = useState([]);
  const [copied, setCopied] = useState(false);
  
  const chessRef = useRef(null);
  const socketRef = useRef(null);
  const audioRef = useRef({
    move: new Audio('/sounds/move.mp3'),
    capture: new Audio('/sounds/capture.mp3'),
    check: new Audio('/sounds/check.mp3'),
    gameEnd: new Audio('/sounds/game-end.mp3'),
  });

  // Initialize socket (token is stored in localStorage, not in user object)
  useEffect(() => {
    if (user) {
      const token = localStorage.getItem('token');
      if (token) {
        socketRef.current = getSocket(token);
      }
    }
  }, [user]);

  // Initialize chess instance
  const initChess = useCallback((fen) => {
    const chess = new Chess(fen || undefined);
    chessRef.current = chess;
    calculateCapturedPieces(chess);
    return chess;
  }, []);

  // Calculate captured pieces
  const calculateCapturedPieces = (chess) => {
    const pieces = { white: [], black: [] };
    const fen = chess.fen();
    const board = chess.board();
    
    // Count pieces on board
    const onBoard = { w: {}, b: {} };
    board.flat().forEach(square => {
      if (square) {
        const color = square.color;
        const type = square.type;
        onBoard[color][type] = (onBoard[color][type] || 0) + 1;
      }
    });
    
    // Standard starting pieces
    const starting = {
      p: 8, r: 2, n: 2, b: 2, q: 1, k: 1
    };
    
    // Calculate captured
    Object.entries(starting).forEach(([type, count]) => {
      const whiteMissing = count - (onBoard.w[type] || 0);
      const blackMissing = count - (onBoard.b[type] || 0);
      
      for (let i = 0; i < whiteMissing; i++) {
        pieces.black.push(type.toUpperCase());
      }
      for (let i = 0; i < blackMissing; i++) {
        pieces.white.push(type);
      }
    });
    
    setCapturedPieces(pieces);
  };

  // Fetch game data
  const fetchGame = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/games/${gameId}`);
      if (data.success && data.game) {
        setGame(data.game);
        initChess(data.game.fen);
      } else {
        setError('Game not found');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load game');
    } finally {
      setLoading(false);
    }
  }, [gameId, initChess]);

  useEffect(() => {
    fetchGame();
  }, [fetchGame]);

  // Socket event handlers
  useEffect(() => {
    if (!gameId || !socketRef.current) return;

    const socket = socketRef.current;

    socket.emit('join_game', gameId);

    socket.on('game_update', (updatedGame) => {
      setGame(updatedGame);
      initChess(updatedGame.fen);
    });

    socket.on('game_move', (payload) => {
      if (payload.fen) {
        setGame(prev => prev ? { ...prev, fen: payload.fen } : null);
        initChess(payload.fen);
      }
    });

    socket.on('player_joined', (data) => {
      setGame(prev => ({ ...prev, ...data.game }));
    });

    socket.on('player_seated', (data) => {
      setGame(prev => ({ ...prev, ...data.game }));
      if (data.game) initChess(data.game.fen);
    });

    socket.on('player_left_seat', (data) => {
      setGame(prev => ({ ...prev, ...data.game }));
    });

    socket.on('game_ended', (data) => {
      const fullGame = data.game || { status: data.status, winnerId: data.winnerId };
      setGame(prev => (prev ? { ...prev, ...fullGame, status: data.status, winnerId: data.winnerId } : fullGame));
      if (fullGame.fen) initChess(fullGame.fen);
      audioRef.current.gameEnd?.play().catch(() => {});
      // Refresh user stats (wins/losses) after game end
      api.get('/auth/me').then(({ data: r }) => r.success && updateUser(r.user));
    });

    socket.on('chat_message', (message) => {
      setMessages(prev => [...prev, message]);
    });

    socket.on('chat_error', (data) => {
      alert(data?.message || 'Failed to send message');
    });

    return () => {
      socket.emit('leave_game', gameId);
      socket.off('game_update');
      socket.off('game_move');
      socket.off('player_joined');
      socket.off('player_seated');
      socket.off('player_left_seat');
      socket.off('game_ended');
      socket.off('chat_message');
      socket.off('chat_error');
    };
  }, [gameId, initChess]);

  // Send chat message
  const handleSendMessage = useCallback((text) => {
    if (!text.trim() || !socketRef.current) return;
    
    socketRef.current.emit('chat_message', {
      gameId,
      body: text,
    });
  }, [gameId]);

  // Handle square click - supports direct move (from, to) for drag-drop to avoid state timing issues
  const handleSquareClick = useCallback(async (square, dragFrom = null) => {
    if (!chessRef.current || game?.status !== 'active') return;

    const uid = user?._id || user?.id;
    const playerColor = (game.whiteId?._id || game.whiteId)?.toString() === (uid?.toString?.() || uid) ? 'white' : 'black';
    const currentTurn = chessRef.current.turn() === 'w' ? 'white' : 'black';

    if (playerColor !== currentTurn) return;

    const fromSquare = dragFrom || selectedSquare;

    // If no square is selected (and no drag-from), select this square
    if (!fromSquare) {
      const piece = chessRef.current.get(square);
      if (piece && piece.color === chessRef.current.turn()) {
        setSelectedSquare(square);
        const moves = chessRef.current.moves({ square, verbose: true });
        setLegalMoves(moves.map(m => m.to));
      }
      return;
    }

    // If clicking same square, deselect
    if (fromSquare === square && !dragFrom) {
      setSelectedSquare(null);
      setLegalMoves([]);
      return;
    }

    // Try to make a move
    try {
      const move = chessRef.current.move({
        from: fromSquare,
        to: square,
        promotion: 'q'
      });

      if (move) {
        if (move.captured) {
          audioRef.current.capture?.play().catch(() => {});
        } else {
          audioRef.current.move?.play().catch(() => {});
        }
        if (chessRef.current.inCheck()) {
          audioRef.current.check?.play().catch(() => {});
        }

        try {
          const { data } = await api.post(`/games/${gameId}/moves`, {
            from: fromSquare,
            to: square,
            promotion: 'q'
          });
          if (data.success && data.game) {
            setGame(data.game);
            initChess(data.game.fen);
          } else {
            initChess(game?.fen);
          }
        } catch (err) {
          console.error('Move API error:', err);
          initChess(game?.fen);
        }

        setSelectedSquare(null);
        setLegalMoves([]);
      } else {
        // Invalid move - try selecting this square instead
        const piece = chessRef.current.get(square);
        if (piece && piece.color === chessRef.current.turn()) {
          setSelectedSquare(square);
          const moves = chessRef.current.moves({ square, verbose: true });
          setLegalMoves(moves.map(m => m.to));
        } else {
          setSelectedSquare(null);
          setLegalMoves([]);
        }
      }
    } catch (err) {
      console.error('Move error:', err);
      setSelectedSquare(null);
      setLegalMoves([]);
    }
  }, [selectedSquare, game, user, gameId]);

  const [sitLoading, setSitLoading] = useState(false);
  const [leaveLoading, setLeaveLoading] = useState(false);

  // Handle resign (forfeit - opponent wins immediately)
  const handleResign = async () => {
    if (!window.confirm('Are you sure you want to resign? Your opponent will win.')) return;
    
    try {
      const { data } = await api.post(`/games/${gameId}/resign`);
      if (data.success && data.game) {
        setGame(data.game);
        initChess(data.game.fen);
        audioRef.current.gameEnd?.play().catch(() => {});
        api.get('/auth/me').then(({ data: r }) => r.success && updateUser(r.user));
      }
    } catch (err) {
      console.error('Resign error:', err);
    }
  };

  // Handle sit (join game as black)
  const handleSit = async () => {
    setSitLoading(true);
    try {
      const { data } = await api.post(`/seats/${gameId}/sit`);
      if (data.success && data.game) {
        setGame(data.game);
        initChess(data.game.fen);
      }
    } catch (err) {
      console.error('Sit error:', err.response?.data?.message || 'Failed to join game');
    } finally {
      setSitLoading(false);
    }
  };

  // Handle leave seat (another player can take the seat within 30 min)
  const handleLeaveSeat = async () => {
    if (!window.confirm('Leave the game? Another player can take your seat within 30 minutes.')) return;
    setLeaveLoading(true);
    try {
      const { data } = await api.post(`/seats/${gameId}/leave-seat`);
      if (data.success && data.game) {
        setGame(data.game);
        initChess(data.game.fen);
      }
    } catch (err) {
      console.error('Leave error:', err);
    } finally {
      setLeaveLoading(false);
    }
  };

  // Copy room code (no alert - silent copy with subtle feedback)
  const copyRoomCode = async () => {
    const codeToCopy = game.roomId?.code || game.code || '';
    if (!codeToCopy) return;
    try {
      await navigator.clipboard.writeText(codeToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  if (loading) {
    return (
      <div className="game-room-loading">
        <div className="loading-spinner-large"></div>
        <p>Loading game...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="game-room-error">
        <div className="error-icon">⚠️</div>
        <h2>Error Loading Game</h2>
        <p>{error}</p>
        <button onClick={() => navigate('/dashboard')} className="btn-primary">
          Back to Dashboard
        </button>
      </div>
    );
  }

  if (!game) return null;

  // Map backend structure (whiteId/blackId) to players object
  const whitePlayer = game.whiteId || game.players?.white || null;
  const blackPlayer = game.blackId || game.players?.black || null;
  const gameStatus = game.status;
  const uid = user?._id || user?.id;
  const wid = (whitePlayer?._id || whitePlayer)?.toString?.() || String(whitePlayer);
  const bid = (blackPlayer?._id || blackPlayer)?.toString?.() || String(blackPlayer);
  const uidStr = uid?.toString?.() || String(uid);
  const isSeatedWhite = wid === uidStr && game.whiteSeated;
  const isSeatedBlack = bid === uidStr && game.blackSeated;
  const isViewer = !isSeatedWhite && !isSeatedBlack;
  const blackSeatAvailable = !game.blackId || !game.blackSeated;
  const canJoinGame = isViewer && blackSeatAvailable && gameStatus !== 'abandoned';
  const playerColor = isSeatedWhite ? 'white' : isSeatedBlack ? 'black' : 'white';
  const opponent = playerColor === 'white' ? blackPlayer : whitePlayer;
  const currentPlayer = playerColor === 'white' ? whitePlayer : blackPlayer;
  const isPlayerTurn = chessRef.current?.turn() === (playerColor === 'white' ? 'w' : 'b');
  const isWaiting = gameStatus === 'waiting' || !(game.blackSeated && game.blackId);
  const isFinished = gameStatus === 'checkmate' || gameStatus === 'stalemate' || gameStatus === 'draw' || gameStatus === 'resignation' || gameStatus === 'abandoned';
  const canChat = isSeatedWhite || isSeatedBlack;
  const isPaused = gameStatus === 'paused';
  const winnerIdStr = (game.winnerId?._id || game.winnerId)?.toString?.() || String(game.winnerId || '');
  const isWinner = winnerIdStr && uidStr && winnerIdStr === uidStr;

  return (
    <div className="game-room">
      {/* Header */}
      <div className="game-room-header">
        <div className="header-left">
          <button onClick={() => navigate('/dashboard')} className="btn-back">
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back
          </button>
          <div className="room-info">
            <span className="room-code-label">Room Code:</span>
            <span className="room-code">{game.roomId?.code || game.code || '—'}</span>
            <button onClick={copyRoomCode} className="btn-copy" title="Copy code">
              {copied ? (
                <span className="copy-feedback">Copied!</span>
              ) : (
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                  <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
                </svg>
              )}
            </button>
          </div>
        </div>
        <div className="header-right">
          <button 
            onClick={() => setChatOpen(!chatOpen)} 
            className={`btn-toggle ${chatOpen ? 'active' : ''}`}
            title="Toggle chat"
          >
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
            </svg>
          </button>
          <button 
            onClick={() => setIsFullscreen(!isFullscreen)} 
            className="btn-toggle"
            title="Fullscreen"
          >
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h4a1 1 0 010 2H6.414l2.293 2.293a1 1 0 11-1.414 1.414L5 6.414V8a1 1 0 01-2 0V4zm9 1a1 1 0 010-2h4a1 1 0 011 1v4a1 1 0 01-2 0V6.414l-2.293 2.293a1 1 0 11-1.414-1.414L13.586 5H12zm-9 7a1 1 0 012 0v1.586l2.293-2.293a1 1 0 111.414 1.414L6.414 15H8a1 1 0 010 2H4a1 1 0 01-1-1v-4zm13-1a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 010-2h1.586l-2.293-2.293a1 1 0 111.414-1.414L15 13.586V12a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Game Area */}
      <div className={`game-room-content ${chatOpen ? 'chat-open' : ''}`}>
        {/* Left Side - Game Board */}
        <div className="game-board-section">
          {/* Waiting Message */}
          {isPaused && (
            <div className="paused-banner">
              <div className="paused-icon">⏸️</div>
              <div>
                <strong>Opponent has left</strong>
                <p>Another player can join within 30 minutes, or you will win by default.</p>
              </div>
            </div>
          )}

          {isWaiting && !isPaused && (
            <div className="waiting-banner">
              <div className="waiting-spinner"></div>
              <div>
                {isViewer && canJoinGame ? (
                  <>
                    <strong>Join the game to play</strong>
                    <p>Click the button below to take the Black seat</p>
                    <button onClick={handleSit} className="btn-join-game" disabled={sitLoading}>
                      {sitLoading ? 'Joining...' : 'Join Game'}
                    </button>
                  </>
                ) : isViewer ? (
                  <>
                    <strong>Spectating</strong>
                    <p>Both seats are occupied. You can watch the game.</p>
                  </>
                ) : (
                  <>
                    <strong>Waiting for opponent...</strong>
                    <p>Share the room code: <strong>{game.roomId?.code || game.code || '—'}</strong></p>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Game Over Banner - with animation */}
          {isFinished && (
            <div className={`game-over-banner animate-in ${isWinner ? 'victory' : game.status === 'abandoned' ? 'expired' : game.status === 'draw' || game.status === 'stalemate' ? 'draw' : 'defeat'}`}>
              <div className="banner-icon">
                {game.status === 'abandoned' ? '⏰' : isWinner ? '🏆' : game.status === 'draw' || game.status === 'stalemate' ? '🤝' : '😔'}
              </div>
              <div className="banner-content">
                <h3>
                  {game.status === 'abandoned'
                    ? 'Room Expired'
                    : game.status === 'checkmate'
                    ? (isWinner ? 'Checkmate! You Win!' : 'Checkmate! You Lost!')
                    : isWinner 
                    ? 'Victory!' 
                    : game.status === 'draw' || game.status === 'stalemate'
                    ? 'Draw' 
                    : game.status === 'resignation'
                    ? 'Opponent Resigned - You Win!'
                    : 'Defeat'}
                </h3>
                <p>
                  {game.status === 'abandoned'
                    ? 'This room was closed after 30 minutes of inactivity'
                    : game.status === 'draw' || game.status === 'stalemate'
                    ? 'Game ended in a draw' 
                    : game.status === 'checkmate' && isWinner
                    ? 'You delivered checkmate. Congratulations!'
                    : game.status === 'checkmate'
                    ? 'Your king has no escape. Checkmate!'
                    : game.status === 'resignation' && isWinner
                    ? 'Your opponent resigned. Victory!'
                    : game.status === 'resignation'
                    ? 'You resigned. Your opponent wins.'
                    : `${isWinner ? 'You' : opponent?.name} won the game`}
                </p>
                <button onClick={() => navigate('/dashboard')} className="btn-return-dashboard">
                  Return to Dashboard
                </button>
              </div>
            </div>
          )}

          {/* Opponent Info */}
          <div className="player-info opponent">
            <div className="player-avatar">
              {opponent?.profilePicture ? (
                <img src={opponent.profilePicture} alt={opponent.name} />
              ) : (
                <div className="avatar-placeholder">
                  {opponent?.name?.[0]?.toUpperCase() || '?'}
                </div>
              )}
            </div>
            <div className="player-details">
              <h3 className="player-name">{opponent?.name || 'Waiting...'}</h3>
              <div className="player-meta">
                <span className="player-level">Level {opponent?.level || 1}</span>
                <span className="player-rating">⭐ {opponent?.rating || 1000}</span>
              </div>
            </div>
            {/* Captured pieces by current player */}
            <div className="captured-pieces">
              {capturedPieces[playerColor].map((piece, i) => (
                <span key={i} className="captured-piece">
                  {getPieceSymbol(piece)}
                </span>
              ))}
            </div>
          </div>

          {/* Chess Board */}
          <div className="board-wrapper">
            <ChessBoard
              fen={game.fen}
              orientation={playerColor}
              selected={selectedSquare}
              legalMoves={legalMoves}
              onSquareClick={handleSquareClick}
              interactive={(isSeatedWhite || isSeatedBlack) && !isWaiting && !isFinished && isPlayerTurn}
              isFullscreen={isFullscreen}
              onExitFullscreen={() => setIsFullscreen(false)}
            />
            
            {/* Turn Indicator */}
            {!isFinished && !isWaiting && (
              <div className={`turn-indicator ${isPlayerTurn ? 'your-turn' : ''}`}>
                {isPlayerTurn ? (
                  <>
                    <span className="indicator-pulse"></span>
                    Your Turn
                  </>
                ) : (
                  <>Opponent's Turn</>
                )}
              </div>
            )}
          </div>

          {/* Current Player Info */}
          <div className="player-info current">
            <div className="player-avatar">
              {currentPlayer?.profilePicture ? (
                <img src={currentPlayer.profilePicture} alt={currentPlayer.name} />
              ) : (
                <div className="avatar-placeholder">
                  {currentPlayer?.name?.[0]?.toUpperCase() || user?.name?.[0]?.toUpperCase()}
                </div>
              )}
            </div>
            <div className="player-details">
              <h3 className="player-name">{currentPlayer?.name || user?.name} (You)</h3>
              <div className="player-meta">
                <span className="player-level">Level {currentPlayer?.level || user?.level || 1}</span>
                <span className="player-rating">⭐ {currentPlayer?.rating || user?.rating || 1000}</span>
              </div>
            </div>
            {/* Captured pieces by opponent */}
            <div className="captured-pieces">
              {capturedPieces[playerColor === 'white' ? 'black' : 'white'].map((piece, i) => (
                <span key={i} className="captured-piece">
                  {getPieceSymbol(piece)}
                </span>
              ))}
            </div>
          </div>

          {/* Game Controls - show when seated and game active or paused */}
          {!isFinished && (isSeatedWhite || isSeatedBlack) && (
            <div className="game-controls">
              <button onClick={handleResign} className="btn-resign">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                Resign
              </button>
              <button onClick={handleLeaveSeat} className="btn-leave-seat" disabled={leaveLoading}>
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414L15 12.414V17a1 1 0 102 0V8a1 1 0 00-1-1h-4a1 1 0 010 2h2.586l-4.293 4.293z" clipRule="evenodd" />
                </svg>
                {leaveLoading ? 'Leaving...' : 'Leave Room'}
              </button>
              <button className="btn-offer-draw" disabled>
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
                </svg>
                Offer Draw
              </button>
            </div>
          )}
        </div>

        {/* Right Side - Info Panel */}
        {chatOpen && (
          <div className="game-info-panel">
            {/* Move History */}
            <div className="move-history-section">
              <div className="section-header">
                <h3>Move History</h3>
                <button 
                  onClick={() => setShowMoveHistory(!showMoveHistory)}
                  className="btn-collapse"
                >
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d={showMoveHistory ? "M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" : "M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"} clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              
              {showMoveHistory && (
                <div className="move-history-list">
                  {game.moves && game.moves.length > 0 ? (
                    <div className="moves-grid">
                      {game.moves.map((move, index) => (
                        <div key={index} className="move-item">
                          <span className="move-number">{Math.floor(index / 2) + 1}.</span>
                          <span className="move-notation">{move.san}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-moves">
                      <p>No moves yet</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Game Info */}
            <div className="game-info-section">
              <h3>Game Information</h3>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Type:</span>
                  <span className="info-value">{game.gameType || 'Standard'}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Entry:</span>
                  <span className="info-value">
                    {game.betAmount === 0 ? 'Free' : `${game.betAmount} 💎`}
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Status:</span>
                  <span className={`info-value status-${game.status}`}>
                    {game.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Chat - only seated players can send messages */}
            <div className="chat-section">
              {!canChat && (
                <p className="chat-restricted-msg">Only players in the game can chat.</p>
              )}
              <ChatBox 
                messages={messages} 
                onSend={handleSendMessage}
                disabled={isFinished || !canChat}
              />
            </div>
          </div>
        )}
      </div>

      <style>{`
        .game-room {
          min-height: 100vh;
          background: var(--color-bg);
          padding-bottom: var(--space-8);
        }

        .game-room-header {
          background: var(--color-bg-elevated);
          border-bottom: 1px solid var(--color-border);
          padding: var(--space-4) var(--space-6);
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: var(--shadow-sm);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: var(--space-4);
        }

        .btn-back {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          background: var(--color-bg);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          font-weight: var(--font-medium);
          color: var(--color-text);
          cursor: pointer;
          transition: all var(--transition);
        }

        .btn-back svg {
          width: 20px;
          height: 20px;
        }

        .btn-back:hover {
          background: var(--color-sage);
          color: white;
          border-color: var(--color-sage);
        }

        .room-info {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          background: rgba(var(--color-forest-rgb), 0.1);
          border-radius: var(--radius);
        }

        .room-code-label {
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          font-weight: var(--font-medium);
        }

        .room-code {
          font-size: var(--text-lg);
          font-weight: var(--font-bold);
          color: var(--color-forest);
          letter-spacing: 0.1em;
          font-family: monospace;
        }

        .btn-copy {
          padding: var(--space-2);
          background: transparent;
          border: none;
          color: var(--color-forest);
          cursor: pointer;
          border-radius: var(--radius-sm);
          transition: all var(--transition);
        }

        .btn-copy svg {
          width: 18px;
          height: 18px;
        }

        .copy-feedback {
          font-size: var(--text-xs);
          font-weight: var(--font-bold);
          color: #22c55e;
          animation: fadeIn 0.2s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .btn-copy:hover {
          background: var(--color-forest);
          color: white;
        }

        .header-right {
          display: flex;
          gap: var(--space-2);
        }

        .btn-toggle {
          padding: var(--space-2);
          background: var(--color-bg);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          cursor: pointer;
          transition: all var(--transition);
          color: var(--color-text);
        }

        .btn-toggle svg {
          width: 24px;
          height: 24px;
        }

        .btn-toggle:hover,
        .btn-toggle.active {
          background: var(--color-forest);
          color: white;
          border-color: var(--color-forest);
        }

        .game-room-content {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-8);
          padding: var(--space-6);
          max-width: 1400px;
          margin: 0 auto;
        }

        .game-room-content.chat-open {
          grid-template-columns: 1fr 400px;
        }

        .game-board-section {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .waiting-banner {
          background: linear-gradient(135deg, rgba(var(--color-sage-rgb), 0.2), rgba(var(--color-forest-rgb), 0.1));
          border: 2px dashed var(--color-sage);
          border-radius: var(--radius-xl);
          padding: var(--space-6);
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-4);
        }

        .waiting-spinner {
          width: 40px;
          height: 40px;
          border: 4px solid rgba(var(--color-forest-rgb), 0.2);
          border-top-color: var(--color-forest);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .btn-join-game {
          margin-top: var(--space-4);
          padding: var(--space-3) var(--space-6);
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          color: white;
          border: none;
          border-radius: var(--radius-lg);
          font-weight: var(--font-bold);
          cursor: pointer;
          transition: all var(--transition);
        }

        .btn-join-game:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .btn-join-game:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .paused-banner {
          background: linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(245, 158, 11, 0.05));
          border: 2px dashed rgb(245, 158, 11);
          border-radius: var(--radius-xl);
          padding: var(--space-6);
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-4);
        }

        .paused-icon {
          font-size: 2.5rem;
        }

        .paused-banner strong {
          display: block;
          margin-bottom: var(--space-2);
          color: var(--color-slate);
        }

        .paused-banner p {
          margin: 0;
          color: var(--color-text-muted);
        }

        .chat-restricted-msg {
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          margin: 0 0 var(--space-2);
          padding: var(--space-2);
          background: rgba(var(--color-sage-rgb), 0.1);
          border-radius: var(--radius);
        }

        .waiting-banner strong {
          display: block;
          font-size: var(--text-lg);
          margin-bottom: var(--space-2);
          color: var(--color-forest);
        }

        .game-over-banner {
          background: var(--color-bg-elevated);
          border-radius: var(--radius-xl);
          padding: var(--space-6);
          display: flex;
          align-items: center;
          gap: var(--space-4);
          box-shadow: var(--shadow-lg);
          border: 2px solid var(--color-border);
        }

        .game-over-banner.animate-in {
          animation: bannerSlideIn 0.5s ease-out;
        }

        @keyframes bannerSlideIn {
          from {
            opacity: 0;
            transform: translateY(-20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .btn-return-dashboard {
          margin-top: var(--space-4);
          padding: var(--space-3) var(--space-6);
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          color: white;
          border: none;
          border-radius: var(--radius-lg);
          font-weight: var(--font-bold);
          cursor: pointer;
          transition: all var(--transition);
        }

        .btn-return-dashboard:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .game-over-banner.victory {
          background: linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(34, 197, 94, 0.05));
          border-color: rgb(34, 197, 94);
        }

        .game-over-banner.defeat {
          background: linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(239, 68, 68, 0.05));
          border-color: rgb(239, 68, 68);
        }

        .game-over-banner.expired {
          background: linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(245, 158, 11, 0.05));
          border-color: rgb(245, 158, 11);
        }

        .banner-icon {
          font-size: 4rem;
          line-height: 1;
        }

        .banner-content h3 {
          font-size: var(--text-2xl);
          margin: 0 0 var(--space-2);
        }

        .banner-content p {
          margin: 0;
          color: var(--color-text-muted);
        }

        .player-info {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          padding: var(--space-5);
          background: var(--color-bg-elevated);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow);
          border: 2px solid var(--color-border);
          transition: all var(--transition);
        }

        .player-info.opponent {
          border-color: rgba(239, 68, 68, 0.3);
        }

        .player-info.current {
          border-color: rgba(34, 197, 94, 0.3);
        }

        .player-avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid var(--color-border);
          flex-shrink: 0;
        }

        .player-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .avatar-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--color-sage), var(--color-forest));
          color: white;
          font-size: var(--text-2xl);
          font-weight: var(--font-bold);
        }

        .player-details {
          flex: 1;
        }

        .player-name {
          font-size: var(--text-lg);
          font-weight: var(--font-bold);
          margin: 0 0 var(--space-2);
          color: var(--color-slate);
        }

        .player-meta {
          display: flex;
          gap: var(--space-4);
          font-size: var(--text-sm);
        }

        .player-level {
          padding: var(--space-1) var(--space-3);
          background: rgba(var(--color-sage-rgb), 0.2);
          border-radius: var(--radius-full);
          font-weight: var(--font-semibold);
          color: var(--color-forest);
        }

        .player-rating {
          padding: var(--space-1) var(--space-3);
          background: rgba(255, 215, 0, 0.2);
          border-radius: var(--radius-full);
          font-weight: var(--font-semibold);
          color: #b8860b;
        }

        .captured-pieces {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-1);
          max-width: 120px;
        }

        .captured-piece {
          font-size: var(--text-lg);
          opacity: 0.7;
        }

        .board-wrapper {
          position: relative;
        }

        .turn-indicator {
          margin-top: var(--space-4);
          padding: var(--space-3) var(--space-5);
          background: var(--color-bg-elevated);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-lg);
          text-align: center;
          font-weight: var(--font-bold);
          font-size: var(--text-lg);
          color: var(--color-text-muted);
          transition: all var(--transition);
        }

        .turn-indicator.your-turn {
          background: linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(34, 197, 94, 0.05));
          border-color: rgb(34, 197, 94);
          color: rgb(34, 197, 94);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
        }

        .indicator-pulse {
          width: 12px;
          height: 12px;
          background: rgb(34, 197, 94);
          border-radius: 50%;
          animation: pulse-dot 1.5s ease-in-out infinite;
        }

        @keyframes pulse-dot {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.3);
          }
        }

        .game-controls {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-3);
          margin-top: var(--space-4);
          padding: var(--space-4);
          background: var(--color-bg-elevated);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
        }

        .game-controls .ctrl-label {
          width: 100%;
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
          color: var(--color-text-muted);
          margin-bottom: var(--space-1);
        }

        .btn-resign,
        .btn-leave-seat,
        .btn-offer-draw {
          flex: 1;
          min-width: 120px;
          padding: var(--space-3) var(--space-4);
          border: none;
          border-radius: var(--radius-lg);
          font-weight: var(--font-semibold);
          cursor: pointer;
          transition: all var(--transition);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          font-size: var(--text-sm);
        }

        .btn-resign {
          background: linear-gradient(135deg, rgb(239, 68, 68), rgb(220, 38, 38));
          color: white;
          box-shadow: 0 2px 8px rgba(239, 68, 68, 0.3);
        }

        .btn-resign:hover {
          background: linear-gradient(135deg, rgb(220, 38, 38), rgb(185, 28, 28));
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);
        }

        .btn-leave-seat {
          background: linear-gradient(135deg, var(--color-sage), var(--color-forest));
          color: white;
          box-shadow: 0 2px 8px rgba(var(--color-forest-rgb), 0.3);
        }

        .btn-leave-seat:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(var(--color-forest-rgb), 0.4);
        }

        .btn-leave-seat:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .btn-offer-draw {
          background: var(--color-bg);
          color: var(--color-text-muted);
          border: 2px solid var(--color-border);
        }

        .btn-offer-draw:hover:not(:disabled) {
          background: var(--color-sage);
          color: white;
          border-color: var(--color-sage);
          transform: translateY(-2px);
        }

        .btn-offer-draw:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .btn-resign svg,
        .btn-leave-seat svg,
        .btn-offer-draw svg {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
        }

        .game-info-panel {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .move-history-section,
        .game-info-section,
        .chat-section {
          background: var(--color-bg-elevated);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
          box-shadow: var(--shadow);
          overflow: hidden;
        }

        .section-header {
          padding: var(--space-4) var(--space-5);
          background: rgba(var(--color-sage-rgb), 0.1);
          border-bottom: 1px solid var(--color-border);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .section-header h3 {
          margin: 0;
          font-size: var(--text-base);
          font-weight: var(--font-bold);
          color: var(--color-slate);
        }

        .btn-collapse {
          padding: var(--space-1);
          background: transparent;
          border: none;
          cursor: pointer;
          color: var(--color-text-muted);
          transition: all var(--transition);
        }

        .btn-collapse svg {
          width: 20px;
          height: 20px;
        }

        .btn-collapse:hover {
          color: var(--color-forest);
        }

        .move-history-list {
          padding: var(--space-4);
          max-height: 300px;
          overflow-y: auto;
        }

        .moves-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-2);
        }

        .move-item {
          display: flex;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-3);
          background: var(--color-bg);
          border-radius: var(--radius);
          font-family: monospace;
        }

        .move-number {
          font-weight: var(--font-bold);
          color: var(--color-text-muted);
        }

        .move-notation {
          color: var(--color-slate);
        }

        .empty-moves {
          text-align: center;
          padding: var(--space-8);
          color: var(--color-text-muted);
        }

        .game-info-section {
          padding: var(--space-5);
        }

        .game-info-section h3 {
          margin: 0 0 var(--space-4);
          font-size: var(--text-base);
          font-weight: var(--font-bold);
        }

        .info-grid {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .info-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--space-3);
          background: var(--color-bg);
          border-radius: var(--radius);
        }

        .info-label {
          font-weight: var(--font-medium);
          color: var(--color-text-muted);
          font-size: var(--text-sm);
        }

        .info-value {
          font-weight: var(--font-semibold);
          color: var(--color-slate);
        }

        .status-waiting { color: #f59e0b; }
        .status-active { color: #10b981; }
        .status-in_progress { color: #10b981; }
        .status-completed { color: #3b82f6; }
        .status-draw { color: #6b7280; }
        .status-resignation, .status-resigned { color: #ef4444; }

        .chat-section {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-height: 400px;
        }

        .game-room-loading,
        .game-room-error {
          min-height: 60vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: var(--space-4);
          padding: var(--space-8);
        }

        .loading-spinner-large {
          width: 60px;
          height: 60px;
          border: 4px solid var(--color-border);
          border-top-color: var(--color-forest);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        .error-icon {
          font-size: 4rem;
        }

        .game-room-error h2 {
          color: #ef4444;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .game-room-content.chat-open {
            grid-template-columns: 1fr;
          }

          .game-info-panel {
            order: -1;
          }
        }

        @media (max-width: 768px) {
          .game-room-header {
            padding: var(--space-3) var(--space-4);
          }

          .room-info {
            flex-direction: column;
            gap: var(--space-1);
          }

          .game-room-content {
            padding: var(--space-4);
            gap: var(--space-4);
          }

          .player-info {
            padding: var(--space-3);
          }

          .player-avatar {
            width: 50px;
            height: 50px;
          }

          .game-controls {
            flex-direction: column;
          }

          .captured-pieces {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

// Helper function for piece symbols
function getPieceSymbol(piece) {
  const symbols = {
    p: '♟', r: '♜', n: '♞', b: '♝', q: '♛', k: '♚',
    P: '♙', R: '♖', N: '♘', B: '♗', Q: '♕', K: '♔'
  };
  return symbols[piece] || piece;
}
