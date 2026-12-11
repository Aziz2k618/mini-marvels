# Mini Marvels order notifications

This integration keeps notifications on the WooCommerce server. Do not send WhatsApp
credentials from React, Vite environment variables, browser requests, or checkout code.

## 1. Store-owner email notifications

WooCommerce already provides order emails and dashboard order records. In WordPress:

1. Open **WooCommerce → Settings → Emails**.
2. Open **New order** and enable it.
3. Set the recipient to the store owner's monitored email address.
4. Save changes.
5. Place a controlled test order and confirm delivery. If messages do not arrive,
   configure a transactional SMTP/mail delivery service for WordPress.

The order remains recorded in **WooCommerce → Orders** regardless of email delivery.

## 2. WhatsApp order notifications

The companion plugin is at
`wordpress-plugin/mini-marvels-order-notifications/mini-marvels-order-notifications.php`.
Install it in the WordPress backend under
`wp-content/plugins/mini-marvels-order-notifications/`, then activate it.

It uses the official Meta WhatsApp Cloud API and a pre-approved message template.
Create/prepare a WhatsApp Business Platform app and an approved template named
`mini_marvels_new_order` (or set a different template name). The template body must
contain exactly seven text placeholders in this order:

1. Order number
2. Customer name
3. Customer phone
4. Order total
5. Payment method
6. Ordered products and quantities
7. Delivery address

Suggested template body:

```text
New Mini Marvels order: {{1}}
Customer: {{2}}
Phone: {{3}}
Total: {{4}}
Payment: {{5}}
Items: {{6}}
Delivery address: {{7}}
```

Use the template language code matching the approved Meta template (the plugin default
is `en_US`).

Add these constants to the WordPress `wp-config.php` file, above the line that says
`That's all, stop editing!`:

```php
define( 'MM_WA_ACCESS_TOKEN', 'YOUR_META_ACCESS_TOKEN' );
define( 'MM_WA_PHONE_NUMBER_ID', 'YOUR_META_PHONE_NUMBER_ID' );
define( 'MM_WA_RECIPIENT', '923XXXXXXXXX' ); // Store owner's WhatsApp number, digits only.
define( 'MM_WA_API_VERSION', 'vXX.X' ); // Replace with a currently supported Graph API version.
define( 'MM_WA_TEMPLATE_NAME', 'mini_marvels_new_order' );
define( 'MM_WA_TEMPLATE_LANGUAGE', 'en_US' );
```

Keep the access token private. Do not commit real values to GitHub. Use a permanent
system-user token with only the permissions needed for WhatsApp messaging, and restrict
access to the WordPress configuration file.

The plugin listens for WooCommerce's new-order event, sends the template to the configured
store-owner number, and records success/failure in the order metadata. Events are also
written to **WooCommerce → Status → Logs** under the
`mini-marvels-order-notifications` source. A failed API call is logged; it does not
cancel or roll back the customer's order.

## 3. Important before enabling

- Replace the example values in `wp-config.php` with real Meta credentials.
- Confirm the approved template name, language and seven-placeholder body match exactly.
- Confirm the WhatsApp recipient number is in international format without a leading plus.
- Run a test order only after activating/configuring the plugin.
- Check the order metadata/logs and the owner's WhatsApp inbox after the test.

## Current limitation

The plugin source is committed in this repository, but it is **not installed or activated
on the local WordPress backend by this GitHub change**. The live WhatsApp send cannot work
until the plugin is copied to WordPress, activated, and configured with Meta credentials.
WooCommerce email recipients must also be checked in the WordPress admin as described
above.
