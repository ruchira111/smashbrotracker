# GIF Setup Instructions

## Adding the Smash Bros Characters GIF

To complete the setup, you need to replace the placeholder GIF file with the actual Smash Bros characters GIF:

### Steps:

1. **Locate the placeholder file:**
   ```
   src/assets/gifs/smash-bros-characters.gif
   ```

2. **Replace with your GIF:**
   - Delete the current placeholder file
   - Copy your Smash Bros characters GIF file
   - Rename it to `smash-bros-characters.gif`
   - Place it in the `src/assets/gifs/` directory

3. **Verify the setup:**
   - The GIF will appear in the clock during live sessions
   - The GIF will show as the loading screen when starting a session
   - The GIF should be animated and show the Super Smash Bros characters

### File Requirements:
- Format: GIF (animated)
- Name: `smash-bros-characters.gif`
- Location: `src/assets/gifs/`
- Recommended size: 42x37px for clock, larger for loading screen (will be scaled)

### Features Implemented:
✅ GIF in clock during live sessions  
✅ GIF as loading screen when starting sessions  
✅ Local database (localStorage) for persistent data  
✅ Player data persists between browser sessions  
✅ Game session history is saved  

The data will persist until the browser cache is cleared or the user manually clears localStorage.
