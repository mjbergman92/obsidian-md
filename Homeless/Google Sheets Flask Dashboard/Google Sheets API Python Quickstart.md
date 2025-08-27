Quickstarts explain how to set up and run an app that calls a Google Workspace API.

Google Workspace quickstarts use the API client libraries to handle some details of the authentication and authorization flow. We recommend that you use the client libraries for your own apps. This quickstart uses a simplified authentication approach that is appropriate for a testing environment. For a production environment, we recommend learning about [authentication and authorization](https://developers.google.com/workspace/guides/auth-overview) before [choosing the access credentials](https://developers.google.com/workspace/guides/create-credentials#choose_the_access_credential_that_is_right_for_you) that are appropriate for your app.

Create a Python command-line application that makes requests to the Google Sheets API.

## Objectives

- Set up your environment.
- Install the client library.
- Set up the sample.
- Run the sample.

## Prerequisites

To run this quickstart, you need the following prerequisites:

- Python 3.10.7 or greater
- The [pip](https://pypi.python.org/pypi/pip) package management tool
- [A Google Cloud project](https://developers.google.com/workspace/guides/create-project).
- A Google Account.

## Set up your environment

To complete this quickstart, set up your environment.

### Enable the API

Before using Google APIs, you need to turn them on in a Google Cloud project. You can turn on one or more APIs in a single Google Cloud project.

- In the Google Cloud console, enable the Google Sheets API.
  
  [Enable the API](https://console.cloud.google.com/flows/enableapi?apiid=sheets.googleapis.com)

### Configure the OAuth consent screen

If you're using a new Google Cloud project to complete this quickstart, configure the OAuth consent screen and add yourself as a test user. If you've already completed this step for your Cloud project, skip to the next section.

1. In the Google Cloud console, go to Menu menu > **APIs & Services** > **OAuth consent screen**.
   
   [Go to OAuth consent screen](https://console.cloud.google.com/apis/credentials/consent)

2. Select the user type for your app, then click **Create**.
3. Complete the app registration form, then click **Save and Continue**.
4. For now, you can skip adding scopes and click **Save and Continue**. In the future, when you create an app for use outside of your Google Workspace organization, you must add and verify the authorization scopes that your app requires.

5. If you selected **External** for user type, add test users:
	1. Under **Test users**, click **Add users**.
	2. Enter your email address and any other authorized test users, then click **Save and Continue**.
6. Review your app registration summary. To make changes, click **Edit**. If the app registration looks OK, click **Back to Dashboard**.

### Authorize credentials for a desktop application

To authenticate as an end user and access user data in your app, you need to create one or more OAuth 2.0 Client IDs. A client ID is used to identify a single app to Google's OAuth servers. If your app runs on multiple platforms, you must create a separate client ID for each platform.

1. In the Google Cloud console, go to Menu menu > **APIs & Services** > **Credentials**
   
   [Go to Credentials](https://console.cloud.google.com/apis/credentials)

2. Click **Create Credentials** > **OAuth client ID**.
3. Click **Application type** > **Desktop app**.
4. In the **Name** field, type a name for the credential. This name is only shown in the Google Cloud console.
5. Click **Create**. The OAuth client created screen appears, showing your new Client ID and Client secret.
6. Click **OK**. The newly created credential appears under **OAuth 2.0 Client IDs.**
7. Save the downloaded JSON file as `credentials.json`, and move the file to your working directory.

## Install the Google client library

- Install the Google client library for Python:

```
pip install --upgrade google-api-python-client google-auth-httplib2 google-auth-oauthlib
```

## Configure the sample

1. In your working directory, create a file named `quickstart.py`.
2. Include the following code in `quickstart.py`:
    
    sheets/quickstart/quickstart.py
    
    [View on GitHub](https://github.com/googleworkspace/python-samples/blob/main/sheets/quickstart/quickstart.py)

## Run the sample

1. In your working directory, build and run the sample:
    
    ```
    python3 quickstart.py
    ```
    
2. The first time you run the sample, it prompts you to authorize access:
    
    1. If you're not already signed in to your Google Account, you're prompted to sign in. If you're signed in to multiple accounts, select one account to use for authorization.
    2. Click **Accept**.
    
    Authorization information is stored in the file system, so the next time you run the sample code, you aren't prompted for authorization.
    

You have successfully created your first Python application that makes requests to the Google Sheets API.