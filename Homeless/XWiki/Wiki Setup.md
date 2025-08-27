Its probably a good idea to go through and keep track of things I have learned while creating the wiki

# Setup Ubuntu on WSL
I first had to clear the WSL Ubuntu machine
I ran 
`wsl --list --verbose`
`wsl --unregister <DistributionName>` where `DistributionName` was `Ubuntu-20.04`
`wsl --install -d <DistributionName>` again with `DistributionName` as `Ubuntu-20.04`

# Installing Java on Ubuntu
XWiki runs on java, so I had to install java. I installed version 11 using the following commands
`sudo apt update`
`sudo apt install openjdk-11-jdk`
and just to double check the installation was successful
`java --version`

# Installing XWiki
I followed the instructions [[[Installation using Debian (.DEB) packages (XWiki.org)](https://www.xwiki.org/xwiki/bin/view/Documentation/AdminGuide/Installation/InstallationViaAPT/)|here]] on the XWiki site. 
## APT Configuration
These commands configure the package manager for the upcoming installation
`sudo wget https://maven.xwiki.org/xwiki-keyring.gpg -O /usr/share/keyrings/xwiki-keyring.gpg`
`sudo wget "https://maven.xwiki.org/stable/xwiki-stable.list" -O /etc/apt/sources.list.d/xwiki-stable.list`

Then to view the xwiki repo options run
`sudo apt-get update`
`apt-cache search xwiki`
## Actually Installing XWiki
I installed the XWiki with Xjetty and MariaDB. I think MariaDB is a good long term solution and I didn't want to have to deal with the complexity of Tomcat, given Tomcat is for serving much for intense applications to a wider user base. 

To install with Xjextty and MariaDB:
`sudo apt install xwiki-xjetty-mariadb`

During installation, DB config came up and i entered a password for the xwiki user on the database, and i saved that in 1Password.

At this point, you can view the xwiki front end on port 8080 of the machine serving the xwiki. (ex. http://localhost:8080 or http://your_ip:8080)

# Initial Configuration / Install of XWiki
From the front end, you go through a process of setting up and administrator, which I created one for myself. The login I saved in 1Password like all my other ones. 
From there it asks to install a flavor, which I chose the default. Installation takes a bit.

Once the wiki is available to you, it runs you through a quick tour of the wiki webpage layout, which makes the interface more understandable. The tour is available anytime you need a reminder in the bottom right corner via the "Show tour" button.

# Installed Apache
I installed apache2 
`sudo apt install apache2`

I changed the firewall setting 
`sudo ufw allow 'Apache Full'`

You can check on the status of the apache server using
`sudo systemctl status apache2`

I stopped here because I don't plan on going through with setting up apache on my machine. I will wait until I set it up on the company servers to do that.
#TODO Migrate XWiki to Company Server on a VM
#TODO Setup Apache / NGINX on Server for Intranet wide access

# Profile of Administrator
I began following a tutorial for Creating a FAQ Application.
I edited the Preferences of my user so that I can display hidden pages and I am an advanced user, like "terminal" page creation... whatever terminal page creation means.
#TODO Find out what a terminal page is

# Creating FAQ Wiki

#TODO describe intial following of turtorial and design of FAQs section

# XJetty and Wiki Configuration & Management
I figure I need to know where the files are that are running the xwiki and also some basic idea of how to manage the serving of the application and the configuration for adding custom components.

See [Overview of the Important Files](https://www.xwiki.org/xwiki/bin/view/Documentation/AdminGuide/Installation/InstallationViaAPT#HOverviewoftheimportantfiles).

The service that is running is xwiki

To check the status
`sudo systemctl status xwiki`

# Custom Components
Creating custom components starts with [Creating XWiki Components (XWiki.org)](https://www.xwiki.org/xwiki/bin/view/Documentation/DevGuide/Tutorials/WritingComponents/#HFromwikipages). That page will give you most everything to get rolling.