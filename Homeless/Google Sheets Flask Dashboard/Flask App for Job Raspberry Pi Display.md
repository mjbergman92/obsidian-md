If you cannot publish your data to the web due to security concerns, you will have to use the Google Sheets API, which can securely access your data programmatically. This does require a bit more coding, but it ensures your data remains secure.

Here are the basic steps to visualize data securely from Google Sheets on your Raspberry Pi:

1. **Set up Google Sheets API:**

   Follow the Python Quickstart instructions on the Google Sheets API Python page to set up API access. This will involve creating a new project in the Google Cloud Platform Console, enabling the API, and downloading a credentials file. 

   Note: This requires a Google account with access to Google Sheets and the ability to enable APIs.

2. **Install Necessary Packages:**

   On your Raspberry Pi, you'll need to install several packages, including `gspread` (to access Google Sheets), `oauth2client` (to authorize with the API), `flask` (to create a web server), `pandas` (to process the data), and `matplotlib` (to create the plot).

   Open a terminal and install them using pip:

   ```
   sudo pip3 install gspread oauth2client flask pandas matplotlib
   ```

3. **Create Your Flask App:**

   Here's an example of how you might create a Flask app that gets data from Google Sheets and visualizes it with matplotlib:

   ```python
   from flask import Flask, render_template
   import pandas as pd
   import gspread
   from oauth2client.service_account import ServiceAccountCredentials
   import matplotlib.pyplot as plt
   import io
   import base64
   import urllib

   app = Flask(__name__)

   def get_data():
       # Use the same scope you used in the quickstart tutorial
       scope = ['https://spreadsheets.google.com/feeds',
                'https://www.googleapis.com/auth/drive']
       creds = ServiceAccountCredentials.from_json_keyfile_name('credentials.json', scope)
       client = gspread.authorize(creds)
       
       sheet = client.open('your-sheet-name').sheet1
       data = sheet.get_all_records()

       df = pd.DataFrame(data)

       return df

   @app.route('/')
   def home():
       df = get_data()
       
       # Plotting code (modify as needed)
       plt.figure(figsize=(9,6))
       df.plot()
       plt.tight_layout()
       img = io.BytesIO()
       plt.savefig(img, format='png')
       img.seek(0)
       plot_url = urllib.parse.quote(base64.b64encode(img.read()).decode())

       return render_template('index.html', plot_url=plot_url)

   if __name__ == '__main__':
       app.run(debug=True, host='0.0.0.0')
   ```

   Make sure to replace `'your-sheet-name'` with the name of your Google Sheet and ensure that the plotting code is appropriate for your data.

4. **Create Your HTML Template:**

   You'll need to create an HTML file named `index.html` in a new `templates` directory in the same directory as your Flask app:

   ```html
   <!DOCTYPE html>
   <html>
   <head>
       <title>Google Sheets Data</title>
   </head>
   <body>
       <img src="data:image/png;base64,{{ plot_url }}">
   </body>
   </html>
   ```

5. **Run Your Flask App:**

   You can now run your Flask app with the command:

   ```
   python3 your_flask_app.py
   ```

Then, navigate to your Raspberry Pi's IP address at the port specified (the default is 5000) in a web browser. If you're running the browser on the Pi itself, the address would be `http://localhost:5000`.

This will securely display your Google Sheets data as a plot that updates each time you refresh the page. For an automatic refresh, you can use a JavaScript meta refresh tag in your HTML to force the page to reload every so often. However, be careful not to set the refresh rate too high, as each refresh will require a call to the Google Sheets API.