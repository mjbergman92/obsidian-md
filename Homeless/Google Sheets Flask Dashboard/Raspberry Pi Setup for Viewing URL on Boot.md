
Here's a simple and sleek way to display Google Sheets data on a Raspberry Pi. 

**Prerequisites:**
- A Raspberry Pi with internet connectivity, running a desktop environment such as Raspbian.
- A Google account with access to Google Sheets.

**Steps:**

1. **Get your Google Sheets data ready:**
   
   Prepare your Google Sheets data. Make sure it is in a state that you are happy to display. 

2. **Publish your Google Sheet to the web:**
   
   - Open your Google Sheet.
   - Click on `File` > `Publish to the web`.
   - Choose `Web Page`, then select the sheets you want to publish.
   - Click `Publish`.
   
   This will give you a link that you can use to access your Google Sheets data. 

3. **Install Chromium Web Browser:**

   If it isn't already installed on your Raspberry Pi, you'll need to install a web browser. Chromium is a good choice. 

   Open a terminal and run the following commands:

   ```
   sudo apt update
   sudo apt install chromium-browser
   ```

4. **Open Google Sheets on Boot:**
   
   You'll want your Raspberry Pi to automatically open your Google Sheet when it boots up. 

   You can do this by modifying the autostart file. In the terminal, run:

   ```
   nano ~/.config/lxsession/LXDE-pi/autostart
   ```

   At the end of the file, add the following line:

   ```
   @chromium-browser --kiosk --app=[Your-Published-Google-Sheets-URL]
   ```

   This will open Chromium in kiosk mode (full screen) on boot, opening your Google Sheets data. 

5. **Reboot:**
   
   Finally, reboot your Raspberry Pi to see your Google Sheet in action!

   ```
   sudo reboot
   ```

Please note that while this method is easy and simple, it has its limitations. The data you see will only be as up to date as your last refresh and it won't be as interactive as a Power BI display. For more complex visualizations or up-to-the-minute data, you might want to consider using the Google Sheets API to pull data directly into a Python script, and then display it using a library such as Dash or Bokeh.