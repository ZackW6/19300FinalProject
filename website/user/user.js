const username = prompt("Please enter your username:");

//https://developer.mozilla.org/en-US/docs/Web/API/File_API/Using_files_from_web_applications
const inputElement = document.getElementById("file-picker");
document.getElementById("button").addEventListener("click", handleFiles);

async function handleFiles() {
    const formData = new FormData();
    const fileList = inputElement.files;
    //https://expressjs.com/en/resources/middleware/multer/
    //Get files input and add them to a sendable thing
    for (const file of fileList) {
        //https://developer.mozilla.org/en-US/docs/Web/API/FormData/append
        const name = file.webkitRelativePath || file.name;
        formData.append('files', file, name, 'HI');
    }
    //send, and wait till response before sending more
    const response = await fetch('http://localhost:3000/upload', {
        //https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
        method: 'POST',
        //Pass in username, so websites are "owned" by users
        headers: {
            'x-username': username,
        },
        body: formData
    });
}