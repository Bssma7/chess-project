# 🔊 Chess Game Sounds

This directory contains sound effects for the chess game.

## Required Sound Files

Place the following `.mp3` files in this directory:

### 1. **move.mp3**
- Plays when: A piece moves to an empty square
- Suggested sound: Gentle piece placement sound
- Duration: ~0.5 seconds

### 2. **capture.mp3**
- Plays when: A piece captures another piece
- Suggested sound: Slightly louder, more impactful sound
- Duration: ~0.5 seconds

### 3. **check.mp3**
- Plays when: A king is in check
- Suggested sound: Alert/warning sound
- Duration: ~0.8 seconds

### 4. **game-end.mp3**
- Plays when: Game ends (checkmate, resignation, draw)
- Suggested sound: Victory/conclusion fanfare
- Duration: ~1-2 seconds

## Where to Get Sounds

### Free Resources:
1. **Freesound.org** - https://freesound.org/
2. **Zapsplat** - https://www.zapsplat.com/
3. **BBC Sound Effects** - https://sound-effects.bbcrewind.co.uk/
4. **Chess.com sounds** - Extract from open-source chess apps

### Creating Custom Sounds:
- Use tools like Audacity (free)
- Record real chess pieces
- Generate synthetic sounds
- Edit and optimize for web

## Audio Format Requirements

- **Format**: MP3
- **Bitrate**: 128 kbps recommended
- **Sample Rate**: 44.1 kHz
- **Channels**: Mono or Stereo
- **File Size**: Keep under 100 KB per file

## Implementation

The sounds are loaded in `GameRoom.jsx`:

```javascript
const audioRef = useRef({
  move: new Audio('/sounds/move.mp3'),
  capture: new Audio('/sounds/capture.mp3'),
  check: new Audio('/sounds/check.mp3'),
  gameEnd: new Audio('/sounds/game-end.mp3'),
});
```

## Testing

After adding sound files:
1. Open GameRoom
2. Make moves to trigger sounds
3. Check browser console for audio errors
4. Adjust volume levels if needed

## Optional Enhancements

Consider adding:
- **castle.mp3** - Special sound for castling
- **promotion.mp3** - Pawn promotion sound
- **timer.mp3** - Low time warning
- **notification.mp3** - Turn notification

## Notes

- Sounds are currently optional - game works without them
- Failed audio playback is caught and ignored
- Browser autoplay policies may affect sound playback
- Consider adding volume controls in future updates
