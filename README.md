# CV Builder

A small React app that turns a few forms into a clean, printable CV. Built for the
[CV Application project](https://www.theodinproject.com/lessons/node-path-react-new-cv-application)
in The Odin Project's React course.

## What it does

- **General information** - name, job title, email, phone number and location.
- **Education** - school, title of study and the dates you studied.
- **Experience** - company, position, main responsibilities and the dates you worked there.
- Every section has **Submit** and **Edit** buttons. Submitting shows the values as plain
  text; Edit brings the form back with the saved values filled in.
- You can add as many education and experience entries as you like, and edit or delete each one.
- The CV on the right updates whenever a section is submitted.
- **Print / save PDF** prints only the CV, without the forms.

## Run it locally

```bash
npm install
npm run dev
```

Other scripts: `npm run build` makes a production build in `dist/`, `npm run preview` serves
that build, and `npm run lint` checks the code.

## Structure

```
src/
  App.jsx               holds the CV state and passes it down
  components/
    GeneralSection.jsx  form and summary for personal details
    EntrySection.jsx    list of entries with add, edit and delete
    EntryForm.jsx       form for one education or experience entry
    Field.jsx           label, input and hint
    Section.jsx         card wrapper
    CvPreview.jsx       the finished CV
  data/cv.js            field definitions, example data, date helpers
  styles/               one CSS file per area
```

## Built with

React 19 and Vite.
