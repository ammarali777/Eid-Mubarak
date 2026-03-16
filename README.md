# 🎁 Eid Mubarak - Interactive Gift with Message Collection

A stunning, interactive Eid celebration gift where people can send you return messages that arrive directly in your email!

## Features ✨

### For Visitors
- **Beautiful Gift Box**: Click to open the interactive gift
- **Eid Mubarak Greeting**: Stunning animated greeting page
- **Wishes Collection**: 6 beautiful pre-written Eid wishes
- **Message Form**: Send you personal return messages
- **Instant Confirmation**: Know their message was received
- **Responsive Design**: Works on desktop, tablet, and mobile

### For You
- **Email Integration**: Receive all messages directly in your inbox
- **Beautiful Email Templates**: Professionally formatted message emails
- **Confirmation Emails**: Visitors get auto-replies
- **Reply Directly**: Each message shows the sender's email for easy replies
- **Message History**: All emails saved in your inbox

## Quick Start 🚀

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Create `.env` file** (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your email credentials

3. **Run the server**:
   ```bash
   npm start
   ```

4. **Open in browser**:
   ```
   http://localhost:3000
   ```

## Email Setup 📧

### Gmail (Recommended)
1. Enable 2-Factor Authentication on your Google Account
2. Generate an App Password at myaccount.google.com/apppasswords
3. Add to `.env`:
   ```
   EMAIL_SERVICE=gmail
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   RECIPIENT_EMAIL=your-email@gmail.com
   ```

For detailed setup instructions, see [SETUP.md](SETUP.md)

## How It Works

### User Journey
1. **Welcome**: See the animated Eid gift
2. **Click Gift**: Opens with confetti celebration
3. **Greeting**: Beautiful "Eid Mubarak" message
4. **Wishes**: Browse beautiful pre-written wishes
5. **Message Form**: Enter their name, email, and personal message
6. **Send**: Submit their message
7. **Confirmation**: See success screen with heart animation
8. **Email**: Message arrives in your inbox + confirmation sent to them

### Message Flow
```
Visitor Writes Message
        ↓
Submit to Server
        ↓
Validate Data
        ↓
Send to Your Email (Formatted)
        ↓
Send Confirmation to Visitor
        ↓
Show Success Screen
```

## Customization 🎨

### Change Email Recipient
Edit `.env`:
```
RECIPIENT_EMAIL=recipient@example.com
```

### Customize Frontend
- **Text**: Edit `index.html`
- **Styles**: Edit `style.css`
- **Wishes**: Edit wish cards in `index.html`
- **Colors**: Update color variables in `style.css`

### Modify Email Templates
Edit `server.js` to customize the email HTML templates

## Browser Support 🌐

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## Technical Stack 🛠️

**Frontend:**
- HTML5
- CSS3 (Advanced animations, gradients)
- Vanilla JavaScript (No dependencies)
- Canvas API (Particle effects)

**Backend:**
- Node.js
- Express.js
- Nodemailer (Email sending)
- CORS enabled

## API Documentation

### Send Message Endpoint
**POST** `/api/send-message`

Request body:
```json
{
  "name": "Visitor Name",
  "email": "visitor@email.com",
  "message": "Message content",
  "timestamp": "ISO timestamp"
}
```

Response:
```json
{
  "success": true,
  "message": "Message sent successfully!"
}
```

## Deployment 🌍

### Local Network (LAN)
Find your PC's IP address and share: `http://YOUR_IP:3000`

### Cloud Deployment Options
- **Heroku**: Free tier available
- **Vercel**: Serverless functions
- **AWS**: EC2 or Lambda
- **DigitalOcean**: Droplets
- **Replit**: Free hosting

See [SETUP.md](SETUP.md) for detailed deployment instructions

## File Structure 📁

```
Eid Mubarak/
├── index.html          # Main page
├── style.css           # Styling & animations
├── script.js           # Frontend logic
├── server.js           # Express backend
├── package.json        # Dependencies
├── .env.example        # Configuration template
├── .gitignore          # Git ignore rules
├── README.md           # This file
└── SETUP.md            # Detailed setup guide
```

## Troubleshooting 🔧

**Messages not arriving?**
- Check `.env` file configuration
- Verify email credentials
- Check console for error messages
- See [SETUP.md](SETUP.md) troubleshooting section

**Server won't start?**
- Run `npm install` first
- Check if port 3000 is in use
- Try different PORT in `.env`

**Email sending failing?**
- Verify App Password (not regular password)
- Check 2-Factor Authentication is enabled
- Look at server console for errors

## Performance ⚡

- Lightweight frontendno external dependencies
- Smooth 60fps animations
- Optimized particle system
- Fast email sending via Nodemailer
- Works offline in browser (once loaded)

## Security 🔒

- Environment variables protected (`.env` in `.gitignore`)
- Input validation on server
- Email addresses verified
- CORS enabled for frontend
- No sensitive data in frontend code

## Easter Eggs 🎉

1. **Double-click the gift**: Heart confetti surprise! 💕

## Features Roadmap 🗺️

Future enhancements:
- WhatsApp integration
- Multiple recipient emails
- Message dashboard
- Message analytics
- SMS notifications
- Voice messages

## Contributing 🤝

Feel free to customize and extend this project!

## License 📜

Open source - feel free to use and modify

## Support 💬

For setup help, see [SETUP.md](SETUP.md) - it has comprehensive troubleshooting!

---

**Created with ❤️ for Eid celebrations!**

🌙 ✨ 💚 🎉

**Eid Mubarak!** 🎁
