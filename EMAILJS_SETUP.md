# EmailJS Setup Guide for Contact Form

## 🚀 Complete Setup Instructions

### Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

### Step 2: Create Email Service
1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose **Gmail** (recommended)
4. Connect your Gmail account (gitikarohra9@gmail.com)
5. Note down your **Service ID** (e.g., `service_xyz123`)

### Step 3: Create Email Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Use this template structure:

```
Subject: New Contact Form Message: {{subject}}

From: {{from_name}} <{{from_email}}>

Subject: {{subject}}

Message:
{{message}}

---
This message was sent from your portfolio contact form.
Reply directly to: {{from_email}}
```

4. Save the template and note the **Template ID** (e.g., `template_abc456`)

### Step 4: Get Public Key
1. Go to **Account** → **General**
2. Find your **Public Key** (e.g., `user_def789`)

### Step 5: Update Configuration
1. Open `src/config/emailjs.js`
2. Replace the placeholder values:

```javascript
export const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_xyz123',     // Your actual service ID
  TEMPLATE_ID: 'template_abc456',   // Your actual template ID
  PUBLIC_KEY: 'user_def789'         // Your actual public key
};
```

### Step 6: Test the Form
1. Start your development server: `npm run dev`
2. Go to the Contact page
3. Fill out and submit the form
4. Check gitikarohra9@gmail.com for the test email

## 📧 Email Template Variables

The form sends these variables to your template:
- `{{from_name}}` - Sender's name
- `{{from_email}}` - Sender's email
- `{{subject}}` - Email subject
- `{{message}}` - Email message
- `{{to_email}}` - Recipient (gitikarohra9@gmail.com)

## 🎯 Features Included

✅ **Email Sending** - Sends emails directly to gitikarohra9@gmail.com
✅ **Loading States** - Shows "Sending..." while processing
✅ **Success Messages** - Confirms successful email delivery
✅ **Error Handling** - Shows error messages if sending fails
✅ **Form Reset** - Clears form after successful submission
✅ **Responsive Design** - Works on all devices
✅ **Spam Protection** - EmailJS includes basic spam protection

## 🔧 Troubleshooting

**Form not sending emails?**
1. Check console for error messages
2. Verify your EmailJS credentials in `src/config/emailjs.js`
3. Ensure your EmailJS service is connected to Gmail
4. Check EmailJS dashboard for usage limits

**Emails going to spam?**
1. Add your domain to EmailJS allowed origins
2. Use a custom domain email if possible
3. Ask recipients to whitelist your email

## 💡 Free Tier Limits
- **200 emails/month** on free plan
- **Upgrade** available if you need more

## 🚀 Ready to Use!
Once configured, your contact form will:
1. Send emails directly to gitikarohra9@gmail.com
2. Include all form details (name, email, subject, message)
3. Show professional success/error messages
4. Work reliably without a backend server

Perfect for portfolio websites! 🎨
