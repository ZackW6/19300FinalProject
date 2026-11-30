# 19300FinalProject

This isn't a new problem, but something that I've wanted to do, and is helpful personally. For testing web apps, I would usually use my computer, but after that they are never going anywhere. I wan't to be able to publish apps, and have a domain of my own to publish many games and such.

I have an old personal computer, I want to host a personal website, and make a framework for posting multiple apps in subfolders of a given domain. Ideally I would make a central posting subfolder, and then online folders could be sent, and activated.

I will probably use an ubuntu server, with cloudflare domain. I will probably have to use react for js libraries that allow me to send large messages. Data will be stored in the literal folders it is sent in, such that it can be run.

(**Urgent**,
**Important**)
**MVP**
- [X] * Download necessary stuff for a server, and domain name.
- [X] * Website which accepts and saves text.
- [X] * A way to run that sent code from the website

(**Not Urgent**,
**Important**)
**Schedule**
- [X] * Complex user sent code runs, aka many html and js files working together
- [ ] * A good GUI for sending and managing the website
- [ ] * User specific logins and safety
- [ ] * Capacity for more than just html, js, as why have a server with no backend

(**Urgent**,
**Not Important**)
**Delegate**
- [ ] * 3d graphics in some cases
- [ ] * Data compression for posting speed
- [ ] * Communication between website subfolders, beyond the security and running

(**Not Urgent**,
**Not Important**)
**Delete**
- [ ] * Custom game creator that is made based on the understanding of the types of games published.
- [ ] * Server itself has GUI and such for easy control
- [ ] * Multiple computers used together for compute power


<img width="643" height="433" alt="Screenshot 2026-10-31 at 10 49 35 AM" src="https://github.com/user-attachments/assets/e6efc411-515b-46d4-a599-5f3d4d080af1" />

# How It Works

Unfortunately, this project was much more in depth than I originally thought. I searched for hours to find the exact resources I needed in order to just send files back and forth, let alone learning js and html enough to write it. As such the project was downsized to only the MVP, but it does accomplish that. 

<br>

The frontend user code takes in a given folder, and sends it to the server backend. In the backend, the folder is flattened, some safety operations to make sure good input is received, and deposited into the server itself. If the folder contains an index.html file, the username of the creator plus a certain path mentioned below will grant access to full viewing of the website on the greater web from this computer.

<img width="617" height="350" alt="AdobeExpressPhotos_c8260486d7cc4c3d847658533c02ab83_Edited" src="https://github.com/user-attachments/assets/805db537-cc6f-47b6-9afd-624ddc8ca125" />

# Tech Stack

Framework: NodeJS <br>
Libraries: express, multer, cors, fs, node:path <br>
Data is stored on the server computer <br>

# Install Instructions:
(THIS PROJECT WAS MADE ON WINDOWS, AND SO WORKS FIRST TRY ON WINDOWS)

<br>
You can either clone or direct copy the code. Either way, get the code onto your computer as its whole file, and enter vscode for that folder.
<br>
<br>
<br>

On Mac or Linux you will need to do these steps prior to running the project.

Delete node_modules, package-lock.json, and package.json.

in the main folder, run npm init

Use default values for everything

npm install express

npm install multer

npm install cors


Make sure to have node on by default

Then swap the .vscode tasks for this one.

//STARTS HERE

{

  "version": "2.0.0",
  
  "tasks": [
  
    {
    
      "label": "Start Frontend",
      
      "type": "shell",
      
      "command": "cd website && python3 -m http.server 8080"
      
    }, 
    
    {
    
      "label": "Start Backend",
      
      "type": "shell",
      
      "command": "cd website/server && node server.js"
      
    },
    
    {
    
      "label": "Start Server",
      
      "dependsOn": [
      
        "Start Frontend",
        
        "Start Backend"
        
      ],
      
      "dependsOrder": "parallel",
      
      "problemMatcher": []
      
    }
    
  ]
  
}

//ENDS HERE



**Finally Windows and Linux/Mac should run the same past this point.**

All you need to do now is 

ctrl + shift + p --------- run tasks ---------- Start Server ------------
Then you should be able to go to   http://localhost:8080/user/   type in a username, and submit a website. 
You can view the website at http://localhost:8080/server/uploads/'username'/

# YouTube Video
https://www.youtube.com/watch?v=5Zp7Sn5vqTw
