# emlToHtml

Converts `.eml` email files into standalone `.html` files.

The tool extracts the HTML content from an email, embeds CID images directly into the generated HTML, and renames both the original EML file and the generated HTML file using the email date, sender, and subject.

## Prerequisites

* Node.js (v14+ recommended)
* npm (comes with Node.js)

## Install Dependencies

Before using the project, install the required package:

* npm install mailparser

## Usage

Convert an EML file:

```bash
node index.js "mail.eml"
```

The application will:

* Parse the EML file
* Extract the HTML content
* Embed CID images as Base64 data URLs
* Rename the original EML file
* Create a matching HTML file

Example output:

```text
2026.05.30_sender(at)example.com_Subject.eml
2026.05.30_sender(at)example.com_Subject.html
```

## SendTo Helper Script

The file `EmlToHtml.bat` inside the `scripts` folder can be used to send EML files to the application via the Windows right-click menu.

Place it into your SendTo folder:

```text
C:\Users\User\AppData\Roaming\Microsoft\Windows\SendTo
```

Adjust the path inside the batch file to match the installation location.

Right click an EML file:

Show more options → Send to → EmlToHtml

The script will process the email and create the HTML file in the same folder.
