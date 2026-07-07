const nodemailer=require('nodemailer')
//s1-create a transport
let mail=async (email,username)=>{

let transporter=await nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:process.env.GMAILUSER,
        pass:process.env.GMAILPASS
    }
})

let message={
    from: 'chrohankumar8504@gmail.com', // sender address
    to: email, // list of recipients
    subject: "account creation", // subject line
    text: "welcome", // plain text body
    html: `Hi welcome ${username} your account is created succesfully`, // HTML body
  }

 await transporter.sendMail(message)

 console.log("email sent")

}

module.exports=mail