# Asana Integration Setup Guide

This project can connect to your Asana workspace to display live task data in the analytics dashboard. Follow these steps to configure the integration.

## Prerequisites

- An Asana account with access to a workspace
- Tasks in Asana that you want to track

## Step 1: Get Your Asana Personal Access Token

1. Log in to Asana at [app.asana.com](https://app.asana.com)
2. Click on your profile photo in the top right
3. Select **"My Settings"**
4. Navigate to the **"Apps"** tab
5. Scroll to **"Personal Access Tokens"**
6. Click **"+ New access token"**
7. Give it a name (e.g., "Ticket Analytics Dashboard")
8. Click **"Create token"**
9. **Copy the token immediately** (you won't be able to see it again!)

## Step 2: Get Your Workspace GID

### Method 1: From the Asana URL
1. Go to your Asana workspace
2. Look at the URL: `https://app.asana.com/0/WORKSPACE_GID/...`
3. The number after `/0/` is your workspace GID

### Method 2: Using the API
You can also use the Asana API to list your workspaces:
```bash
curl https://app.asana.com/api/1.0/workspaces \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Step 3: Configure Environment Variables

1. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit the `.env` file and add your credentials:
   ```env
   VITE_ASANA_ACCESS_TOKEN=your_actual_token_here
   VITE_ASANA_WORKSPACE_GID=your_workspace_gid_here
   ```

## Step 4: (Optional) Configure Project Filtering

If you want to track specific projects instead of all tasks in your workspace:

1. Get the Project GIDs from your Asana project URLs:
   - Open a project in Asana
   - Look at the URL: `https://app.asana.com/0/PROJECT_GID/...`
   - Copy the PROJECT_GID

2. Add them to your `.env` file (comma-separated):
   ```env
   VITE_ASANA_PROJECT_GIDS=123456789,987654321
   ```

## Step 5: Configure Custom Fields (Optional)

The dashboard categorizes tasks into "TIE" and "SFDC" platforms. You can use Asana custom fields to specify the platform for each task:

### Option 1: Using Custom Fields
1. In Asana, create a custom field called "Platform" or "System"
2. Add values: "TIE" and "SFDC"
3. Apply this field to your tasks

### Option 2: Using Tags
Simply tag your Asana tasks with:
- `TIE` or `tie` for TIE platform tasks
- `SFDC`, `sfdc`, or `Salesforce` for SFDC platform tasks

If no platform is specified, tasks default to "TIE".

## Step 6: Configure Priority

The dashboard uses numeric priorities (1-11, with 11 being critical). You can:

1. Create a custom field in Asana called "Priority"
2. Use numeric values (1-11) or text values like:
   - "Critical" or "Highest" → Priority 11
   - "High" → Priority 8
   - "Medium" → Priority 5
   - "Low" → Priority 3

Tasks with priority 10 or higher will appear in the "Critical Attention Required" section.

## Step 7: Configure Categories

The dashboard groups tasks by category. You can:

1. Create a custom field in Asana called "Category" or "Type"
2. Or use tags to categorize tasks

Example categories:
- Infrastructure
- Application
- Security
- Network
- Integration
- Customer Support
- Sales Operations

## Step 8: Track Automation

To track which tasks were handled by automation:

1. Create a custom field in Asana called "Automated" or "Automation"
2. Set the value to "Yes" or "True" for automated tasks

This data will be used to calculate automation savings metrics.

## Step 9: Start the Development Server

```bash
npm install
npm run dev
```

The dashboard will:
- Attempt to connect to Asana using your credentials
- Fetch tasks from your workspace or specified projects
- Display a green "Live Asana Data" badge if successful
- Fall back to demo data if the connection fails (showing an orange "Demo Data" badge)

## Troubleshooting

### Issue: Showing "Demo Data" badge

**Possible causes:**
1. Missing or incorrect access token
2. Missing or incorrect workspace GID
3. No tasks in the specified workspace/projects
4. Network connectivity issues
5. Invalid token (expired or revoked)

**Solution:**
1. Check browser console for error messages
2. Verify your `.env` file contains valid credentials
3. Ensure the `.env` file is in the project root
4. Restart the development server after editing `.env`

### Issue: No critical tickets appearing

**Cause:** No tasks with priority ≥ 10 in your Asana workspace

**Solution:**
- Create a "Priority" custom field in Asana
- Set some tasks to priority 11 or use "Critical"/"Highest"

### Issue: All tasks showing as one platform

**Cause:** No platform field/tags configured

**Solution:**
- Add "Platform" custom field or tags to your Asana tasks
- See Step 5 above for configuration

## Data Mapping Reference

| Dashboard Field | Asana Source |
|----------------|--------------|
| Ticket ID | Task GID |
| Platform | Custom field "Platform" or tags (TIE/SFDC) |
| Priority | Custom field "Priority" (1-11 or text) |
| Assignee | Task assignee name |
| Department | Section name |
| Summary | Task name |
| Created At | Task created_at |
| First Response | Task modified_at (approximation) |
| Status | Task completion status |
| Category | Custom field "Category"/"Type" or first tag |
| Automated | Custom field "Automated" (Yes/True) |

## Security Notes

- **Never commit your `.env` file** to version control
- The `.gitignore` file is configured to exclude `.env` files
- Keep your Personal Access Token secure
- Rotate your token periodically
- Use workspace-level tokens, not personal tokens for production

## Support

For issues with:
- **Asana API:** See [Asana Developer Documentation](https://developers.asana.com/)
- **This Integration:** Check the browser console for detailed error messages
