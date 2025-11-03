
# Enhance Project with Animations

This is a code bundle for Enhance Project with Animations. The original project is available at https://www.figma.com/design/02tF5oaAoQrfjCom5wimd7/Enhance-Project-with-Animations.

## Features

- **Ticket Response Analytics Dashboard** - Real-time performance metrics for support tickets
- **Live Asana Integration** - Connect to your Asana workspace to display live task data
- **Multi-Platform Support** - Track TIE and SFDC platform tickets separately
- **Business Hours Calculation** - All metrics calculated using business hours (8am-5pm, M-F)
- **Automation Analytics** - Track automation savings and ROI
- **Animated UI** - Beautiful animations and transitions throughout

## Running the code

1. Install dependencies:
   ```bash
   npm install
   ```

2. (Optional) Configure Asana integration:
   - Copy `.env.example` to `.env`
   - Add your Asana credentials (see [ASANA_SETUP.md](./ASANA_SETUP.md))
   - Without configuration, the app will use demo data

3. Start the development server:
   ```bash
   npm run dev
   ```

## Asana Integration

This project can connect to your Asana workspace to display live task data. See [ASANA_SETUP.md](./ASANA_SETUP.md) for detailed setup instructions.

The dashboard will automatically:
- Fetch tasks from your Asana workspace
- Calculate metrics based on real data
- Display a **"Live Asana Data"** badge when connected
- Fall back to demo data if not configured
  