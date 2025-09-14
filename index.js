const express = require('express')
const app = express()
const nodemailer = require('nodemailer')
const path = require('path')

const port = 3000
app.set('view engine', 'ejs')
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Transporter
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: '',   //your gmail
        pass: ''              // App Password
    }
})

app.post('/send-email', async (req, res) => {
    console.log(req.body);  // Debugging
    const { to, subject, text } = req.body
    try {
        const info = await transporter.sendMail({
            from: '"Digvijay Kumar" <here your gmail>',
            to: to,
            subject: subject,
            text: text,
            // html: '<b>Hello</b>',
            attachments: [
                {
                    filename: 'f.pdf',
                    path: path.join(__dirname, 'files', 'f.pdf')
                    // content: 'This is thee content of the attachment'
                }
            ]
        })
        res.json({ message: 'Email sent Successfully', info })
    } catch (error) {
        console.error(error); // Debugging
        res.status(500).json({ message: 'Failed to send message', error })
    }
})

app.get('/', (req, res) => {
    res.render('mailpage')
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})
