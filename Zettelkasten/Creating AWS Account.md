Each AWS account has a root user account. The idea is to not use the root user account after setting a very secure password.

Use the Identify and Access Management (IAM) service within the AWS account to setup users, groups, roles, and policies. Create a user, assign a group, give that group a role and assign policies. This way for most cases, the root account can be avoided.

A user can authenticate with IAM in the web console, the API, or using the CLI. Once logged in, the defined policies define what resources a user has access to in which AWS regions. These identities within IAM and the resources they have access to are all within the AWS account.

Unlike in the past with Free Tier, an account can be created under the Free Plan or Paid Plan as of 2025. Not everything is available from the Free Plan, including some commonly useful services. You can upgrade to Paid Plan at any time. Free Plan expires after all credits have been used or after 6 months time, with a grace period of 90 days to convert to Paid Plan. All free credits expire after 12 months.

IAM is a global resource, not particular to any AWS region and is shared. 

Before setting up IAM users and user groups and assigning policies, make sure to go the Billing Preferences under Account. Turn on CloudWatch billing alerts and PDF invoices delivery by email. That will make it much easier to track invoices instead of having to go to the management console every time to retrieve invoices. Next setup a monthly budget just to be safe and be notified if projected or actual costs are going to meet your budget limits.

Create a user group called Admin, assign the first Admin policy. Create a user and assign it to the Admins user group. Sign in now on using this user. Go and allow IAM users to manage billing under Billing.

