Identity center is new and uses single sign-on, which is now recommended. IAM is still really important and what is still primarily used for many parts of working with AWS services.

IAM is used to control API requests made by IAM users within an AWS account. A principal is an authenticated user or application that can make a certain request on a resource. 

Users are logins that authenticate using IAM. They can be apart of User Groups. It is highly recommended and standard practice to assign Policies, which dictate which users are principal over what resources, to User Groups as opposed to assigning Policies to Users directly. Roles are for short term elevated privileges to do particular tasks.

Up to 5000 individual user accounts can be created and must be given permissions to do anything. They are principal over no resources by default unless assigned to a user group with policies or directly assigned policies. A user has a friendly name and a resource name, i.e. arn:aws:iam::625148252389:user/Andrea. 

User Groups help tremendously for managing permissions for users. Users can be assigned to multiple user groups and user groups can have multiple users, making it a many to many relationship.

When signing into the AWS Management Console, users must use their username and password in addition to multi-factor authentication (MFA) token if setup. From the CLI and API, an Access key ID and Secret access key are needed, like a username and password. These are used primarily for programmatic access. 

Using Roles or rather having users assumes elevated privileges using policies assigned to roles is advantageous when users need to have those privileges irregularly or those permissions are sensitive.

