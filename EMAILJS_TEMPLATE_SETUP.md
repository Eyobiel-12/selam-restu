# EmailJS Template Setup Guide

## Template Configuration

### Step 1: Access EmailJS Dashboard
1. Go to [https://dashboard.emailjs.com](https://dashboard.emailjs.com)
2. Log in to your account
3. Navigate to **Email Templates**

### Step 2: Create New Template
1. Click **"Create New Template"**
2. Name it: `Restaurant Reservation` (or keep `template_vxrsmju` if updating existing)

### Step 3: Template Settings
- **Service**: Select `service_v5vnf2h` (Gmail)
- **Template Name**: `Restaurant Reservation`
- **Subject**: `New Reservation Request - {{from_name}} - {{date}} at {{time}}`

### Step 4: Copy Template HTML
Copy the HTML from `emailjs-template.html` file and paste it into the EmailJS template editor.

### Step 5: Template Variables
Make sure these variables are available in your template:
- `{{from_name}}` - Customer name
- `{{from_email}}` - Customer email
- `{{phone}}` - Customer phone
- `{{date}}` - Formatted date (e.g., "Monday, January 15, 2024")
- `{{time}}` - Reservation time
- `{{guests}}` - Number of guests
- `{{message}}` - Special requests/message
- `{{reservation_date}}` - Raw date value
- `{{reservation_time}}` - Time slot
- `{{number_of_guests}}` - Guest count
- `{{special_requests}}` - Special requests or "None"
- `{{restaurant_name}}` - Restaurant name

### Step 6: Test Template
1. Click **"Test"** button in EmailJS dashboard
2. Fill in sample data:
   ```
   from_name: John Doe
   from_email: john@example.com
   phone: +31 6 12345678
   date: Monday, January 15, 2024
   time: 19:00
   guests: 4
   message: Window seat preferred
   ```
3. Send test email to verify formatting

### Step 7: Save Template
1. Click **"Save"** to save your template
2. Make sure the Template ID matches: `template_vxrsmju`

## Alternative: Simple Text Template

If you prefer a simpler text-based template, use this:

**Subject**: `New Reservation - {{from_name}} - {{date}} at {{time}}`

**Content**:
```
🍽️ NEW RESERVATION REQUEST
Selam Restaurant

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

👤 CUSTOMER INFORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📅 RESERVATION DETAILS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Date: {{date}}
Time: {{time}}
Number of Guests: {{guests}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💬 SPECIAL REQUESTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
{{message}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Please confirm this reservation within 24 hours.

Reply to: {{from_email}}
Call: {{phone}}
```

## Troubleshooting

### Template Not Receiving Emails
1. Verify Service ID: `service_v5vnf2h`
2. Verify Template ID: `template_vxrsmju`
3. Verify Public Key: `nmxU7-De4vgLwlx_b`
4. Check Gmail service is connected in EmailJS dashboard

### Variables Not Showing
- Make sure variable names match exactly (case-sensitive)
- Use double curly braces: `{{variable_name}}`
- Check that variables are being sent from the form

### Email Formatting Issues
- Test in different email clients
- Use inline CSS for better compatibility
- Keep HTML simple for best results

## Quick Setup Checklist

- [ ] Logged into EmailJS dashboard
- [ ] Created/updated template with ID: `template_vxrsmju`
- [ ] Selected service: `service_v5vnf2h` (Gmail)
- [ ] Copied HTML template content
- [ ] Set subject line with variables
- [ ] Tested template with sample data
- [ ] Saved template
- [ ] Verified template ID matches code

## Support

If you need help:
1. Check EmailJS documentation: https://www.emailjs.com/docs/
2. Verify all credentials are correct
3. Test with the EmailJS test feature first
4. Check browser console for any errors when submitting form
