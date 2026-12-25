# Registration Form

A small React exercise: a sign-up form with a profile picture preview, and a welcome page after it is sent.

## Features

- Name, surname, email, password, birthday and profile picture fields, checked by the browser
- Picture preview before sending
- Client-side routing to `/welcome` with React Router
- A button that clears the form and the saved data

## Run it

```bash
git clone https://github.com/yenicibaha/registration-task.git
cd registration-task/vtask
npm install
npm start
```

Open http://localhost:3000.

## Note

There is no server. The form data, including the password, is kept as plain text in the browser's `localStorage`, so do not enter a real password.
